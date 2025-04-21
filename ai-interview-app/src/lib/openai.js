import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";

GlobalWorkerOptions.workerSrc = "/pdf.worker.mjs";

/**
 * Fetches and extracts text from a given PDF URL.
 * @param {string} pdfUrl - The URL of the PDF file.
 * @returns {Promise<string>} - Extracted text content.
 */
export async function extractTextFromPDF(pdfUrl) {
  try {
    const response = await fetch(pdfUrl);
    if (!response.ok) throw new Error(`Failed to fetch PDF: ${response.statusText}`);
    const pdfData = await response.arrayBuffer();

    const pdf = await getDocument({ data: pdfData }).promise;
    let extractedText = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      extractedText += textContent.items.map((item) => item.str).join(" ") + "\n";
    }

    return extractedText;
  } catch (error) {
    console.error("Error extracting text from PDF:", error);
    return "";
  }
}

/**
 * Generates interview questions based on a given resume (PDF URL).
 * @param {string} resumeUrl - The URL of the resume PDF.
 * @param {string} companyName
 * @param {string | null} industry
 * @param {string} jobDescription
 * @returns {Promise<string>} - A list of generated interview questions.
 */
export async function generateInterviewQuestions(resumeUrl, companyName, industry, jobDescription, questionNumber) {
  const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY; // Securely store your API key
  const apiUrl = 'https://api.openai.com/v1/chat/completions'; // Or other endpoint

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not set in environment variables.');
  }

  try {
    let pdfText = 'NA';
    if (resumeUrl !== '') {
      pdfText = await extractTextFromPDF(resumeUrl);
    }
    if (!pdfText) {
      return ["Could not extract text from the provided URL."];
    }
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4-turbo",
        messages: [
          {role: `system`, content: `You are an experienced HR hiring expert specializing in crafting realistic and insightful interview questions and sample answers. Your goal is to analyse candidate's resume (if provided) generate questions that assess a candidate\'s skills, experience, and suitability for a given role, while also providing sample answers that demonstrate strong responses.`},
          {role: `user`, content: `Generate ${questionNumber} interview questions and corresponding sample answers following these guidelines: \n\n
                                  1. **JSON Output:** Provide the questions and answers in a json list format: [{"question": <question content>, "answer": <answer content>}]. Do not put "json" at start and DO NOT include backslash ('\\') character\n\n
                                  2. **Introduction Question:** the first question should always be about asking the interviewee to introduce himself and/or the reason of applying for this role.\n\n
                                  3. **Second Question:** If resume is provided, the second question must be highly related to the resume details and should mention the the company name or school name covered in the resume. If resume is not provided, the second question must pick a point from the job description and ask the users about their relevant experience and must end with a question mark"\n\n
                                  4. **Human-Like Responses:** Ensure that both the questions and sample answers sound natural and conversational, as if spoken by a human interviewer and candidate.\n\n
                                  5. **Job Description and Resume Alignment:**\n
                                    - Incorporate questions that directly address the requirements listed in the job description (if provided).\n
                                    - Formulate questions that delve into the candidate's past experiences as outlined in their resume (if provided).\n\n
                                  6. **Contextual Information:**\n
                                    - Industry: ${industry ? industry : 'N/A'}\n
                                    - Company: ${companyName !== '' ? companyName : 'N/A'}\n
                                    - Job Description: ${jobDescription !== '' ? jobDescription : 'N/A'}\n
                                    - resume content: \n${pdfText}\n
                                  7. **Behavioral Questions:** Include behavioral questions that start with "Tell me about a time..." or "Describe a situation where..." to assess the candidate's problem-solving and interpersonal skills.\n\n
                                  8. **Technical Questions:** If applicable based on the resume and job description, include some relevant technical questions.\n\n
                                  9. **Realistic Answers:** Sample answers should be thorough, specific, and demonstrate a strong understanding of the subject matter.\n\n
                                  10. **Question Variety:** Ensure a good mix of question types (e.g., open-ended, behavioral, technical) to provide a comprehensive interview experience.`},                 
        ],
        temperature: 0.5,
        //max_tokens: 150,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data['choices'][0]['message']['content'];
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    throw error;
  }
}

/**
 * Generates interview questions based on a given resume (PDF URL).
 * @param {string} resumeUrl - The URL of the resume PDF.
 * @param {string} companyName
 * @param {string | null} industry
 * @param {string} jobDescription
 * @returns {Promise<string>} - A list of generated interview questions.
 */
export async function reformatResume(resumeUrl, companyName, industry, jobDescription) {
  const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY; // Securely store your API key
  const apiUrl = 'https://api.openai.com/v1/chat/completions'; // Or other endpoint

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not set in environment variables.');
  }

  try {
    let pdfText = 'NA';
    if (resumeUrl !== '') {
      pdfText = await extractTextFromPDF(resumeUrl);
      console.log('resume extracted');
    }
    if (!pdfText) {
      return ["Could not extract text from the provided URL."];
    }
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          {
            role: `system`,
            content: `You are a professional resume writer and HTML/CSS designer specializing in creating optimized resumes tailored to specific job descriptions. Your goal is to generate well-structured HTML for a resume that can be easily exported to PDF with excellent readability and layout.`,
          },
          {
            role: `user`,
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
                      ***Industry:*** ${industry}\n
                      ***Job Description:***\n
                      ${jobDescription}\n
                      ***Resume Content:***\n
                      ${pdfText}`,
          },                
        ],
        temperature: 0.3,
        //max_tokens: 150,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API request failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log(data);
    return data['choices'][0]['message']['content'];
  } catch (error) {
    console.error('Error calling OpenAI API:', error);
    throw error;
  }
}