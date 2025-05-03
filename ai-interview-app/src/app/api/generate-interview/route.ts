import { NextRequest, NextResponse } from 'next/server';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import OpenAI from 'openai';

// Configure PDF.js worker (Important for server-side)
GlobalWorkerOptions.workerSrc = '/pdf.worker.mjs'; // Or the correct path.  Copy pdf.worker.mjs to /public

// Initialize OpenAI (Move this outside the handler for efficiency)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // Access server-side env variable
});

/**
 * Fetches and extracts text from a given PDF URL.
 * @param pdfUrl - The URL of the PDF file.
 * @returns Extracted text content.
 */
async function extractTextFromPDF(pdfUrl: string): Promise<string> {
  try {
    const response = await fetch(pdfUrl);
    if (!response.ok) {
      throw new Error(`Failed to fetch PDF: ${response.status} ${response.statusText}`);
    }
    const pdfData = await response.arrayBuffer();

    // Use a standard Promise constructor instead of Promise.withResolvers
    const pdf = await getDocument({ data: pdfData }).promise;
    let extractedText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      for (const item of textContent.items) {
        if ('str' in item) {
          extractedText += item.str + ' ';
        }
      }
      extractedText += '\n';
    }

    return extractedText;
  } catch (error: any) {
    console.error('Error extracting text from PDF:', error);
    return '';
  }
}

/**
 * Generates interview questions based on a given resume (PDF URL).
 * @param resumeUrl - The URL of the resume PDF.
 * @param companyName
 * @param industry
 * @param jobDescription
 * @param questionNumber
 * @returns A list of generated interview questions.
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const { resumeUrl, companyName, industry, jobDescription, questionNumber } =
      await req.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OPENAI_API_KEY is not set in environment variables.' },
        { status: 500 }
      );
    }

    console.log(process.env.OPENAI_API_KEY);

    let pdfText = 'NA';
    if (resumeUrl !== '') {
      pdfText = await extractTextFromPDF(resumeUrl);
    }
    if (!pdfText) {
      return NextResponse.json(
        { error: 'Could not extract text from the provided URL.' },
        { status: 400 }
      );
    }

    const openaiResponse = await openai.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        {
          role: 'system',
          content: `You are an experienced HR hiring expert specializing in crafting realistic and insightful interview questions and sample answers. Your goal is to analyse candidate\'s resume (if provided) generate questions that assess a candidate\'s skills, experience, and suitability for a given role, while also providing sample answers that demonstrate strong responses.`,
        },
        {
          role: 'user',
          content: `Generate ${questionNumber} interview questions and corresponding sample answers following these guidelines: \n\n
                                1. **JSON Output:** Provide the questions and answers in a json list format: [{"question": <question content>, "answer": <answer content>}]. Do not put "json" at start and DO NOT include backslash ('\\') character\n\n
                                2. **Introduction Question:** the first question should always be about asking the interviewee to introduce himself and/or the reason of applying for this role.\n\n
                                3. **Second Question:** If resume is provided, the second question must be highly related to the resume details and should mention the the company name or school name covered in the resume. If resume is not provided, the second question must pick a point from the job description and ask the users about their relevant experience and must end with a question mark"\n\n
                                4. **Human-Like Responses:** Ensure that both the questions and sample answers sound natural and conversational, as if spoken by a human interviewer and candidate.\n\n
                                5. **Job Description and Resume Alignment:**\n
                                  - Incorporate questions that directly address the requirements listed in the job description (if provided).\n
                                  - Formulate questions that delve into the candidate's past experiences as outlined in their resume (if provided).\n\n
                                6. **Contextual Information:**\n
                                  - Industry: ${industry ? industry : 'N/A'}\n
                                  - Company: ${
                                    companyName !== '' ? companyName : 'N/A'
                                  }\n
                                  - Job Description: ${
                                    jobDescription !== '' ? jobDescription : 'N/A'
                                  }\n
                                  - resume content: \n${pdfText}\n
                                7. **Behavioral Questions:** Include behavioral questions that start with "Tell me about a time..." or "Describe a situation where..." to assess the candidate's problem-solving and interpersonal skills.\n\n
                                8. **Technical Questions:** If applicable based on the resume and job description, include some relevant technical questions.\n\n
                                9. **Realistic Answers:** Sample answers should be thorough, specific, and demonstrate a strong understanding of the subject matter.\n\n
                                10. **Question Variety:** Ensure a good mix of question types (e.g., open-ended, behavioral, technical) to provide a comprehensive interview experience.`,
        },
      ],
      temperature: 0.5,
      //max_tokens: 150,
    });

    const data = await openaiResponse;
    const result = data.choices[0]?.message?.content; // Add null/undefined check

    return NextResponse.json(result || { error: "No content from OpenAI" }, { status: 200 });
  } catch (error: any) {
    console.error('Error calling OpenAI API:', error);
    return NextResponse.json(
      { error: 'Failed to generate interview questions', details: error.message || error },
      { status: 500 }
    );
  }
}
