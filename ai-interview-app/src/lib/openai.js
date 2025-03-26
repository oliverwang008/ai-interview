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
          {role: `system`, content: `You are a helpful assistant.`},
          {role: `user`, content: `Generate ${questionNumber} interview questions and corresponding sample answers based on the industry (if not NA), company (if not NA), job description (if not NA) and the resume (if not NA) provided below:\n\n
                                  - put the questions in a json list in the format of [{"question": <question content>, "answer": <answer content>}], return a string and do not put "json" at start and do not include backslash\n\n
                                  - the first question should always be about asking the interviewee to introduce himself and/or the reason of applying\n\n
                                  - make sure that the questions and sample answers feel like being said by a human instead of AI\n\n
                                  - make sure that some questions are about the requirements in job description (if not NA) and some other questions are about the past expriences mentioned in the resume (if not NA)\n\n
                                  - industry: ${industry ? industry : 'NA'}\n\n
                                  - company: ${companyName !== '' ? companyName : 'NA'}\n\n
                                  - job description: ${jobDescription !== '' ? jobDescription : 'NA'}\n\n
                                  - resume content: \n\n${pdfText}`},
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