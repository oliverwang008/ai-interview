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
  } catch (error: unknown) {
    console.error('Error extracting text from PDF:', error);
    return '';
  }
}

/**
 * Reformats a resume based on a given resume (PDF URL).
 * @param resumeUrl - The URL of the resume PDF.
 * @param companyName
 * @param industry
 * @param jobDescription
 * @returns A string containing the reformatted resume.
 */
export async function POST(req: NextRequest): Promise<NextResponse> { // Changed to POST
  try {
    const { resumeUrl, companyName, industry, jobDescription } = await req.json(); // Get data from request body

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OPENAI_API_KEY is not set in environment variables.' },
        { status: 500 }
      );
    }

    let pdfText = 'NA';
    if (resumeUrl !== '') {
      pdfText = await extractTextFromPDF(resumeUrl);
      console.log('resume extracted');
    }
    if (!pdfText) {
      return NextResponse.json(
        { error: 'Could not extract text from the provided URL.' },
        { status: 400 }
      );
    }

    const openaiResponse = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are a professional resume writer and HTML/CSS designer specializing in creating optimized resumes tailored to specific job descriptions. Your goal is to generate well-structured HTML for a resume that can be easily exported to PDF with excellent readability and layout.`,
        },
        {
          role: 'user',
          content: `Please generate a styled HTML resume that is highly tailored to the following job description, enhancing the provided resume content to align with the requirements and keywords. The layout should be advanced yet professional, suitable for PDF export.\n
                      
                      ***Formatting and Styling***\n
                      - Use only black font color and a white background.\n
                      - Do not include any margins in the HTML structure itself.\n
                      
                      ***Content Enhancement***\n
                      - Analyze the "job description" and identify key skills, responsibilities, and qualifications.\n
                      - Review the "resume content" and rephrase or emphasize existing information to better match the job description.\n
                      - If relevant, suggest adding or reordering sections to highlight the most pertinent qualifications for this specific role.\n
                      - Ensure action verbs are used effectively to describe accomplishments.\n
                      
                      ***Response Format***\n
                      - Only include the complete HTML content in your response.\n
                      - Start the response with \`<!DOCTYPE html>\` and end the response with \`</html>\`.\n
                      ***Industry:*** ${industry !== '' ? industry : 'N/A'}\n
                      ***Company:*** ${companyName !== '' ? companyName : 'N/A'}\n
                      ***Job Description:***\n
                      ${jobDescription !== '' ? jobDescription : 'N/A'}\n
                      ***Resume Content:***\n
                      ${pdfText}`,
        },
      ],
      temperature: 0.3,
    });

    const result = openaiResponse.choices[0]?.message?.content;
    
    console.log(result);// Get the string

    return NextResponse.json(result, { status: 200 }); // Return the string in a JSON response
  } catch (error: unknown) {
    console.error('Error calling OpenAI API:', error);
    return NextResponse.json(
      { error: 'Failed to reformat resume', details: error },
      { status: 500 }
    );
  }
}
