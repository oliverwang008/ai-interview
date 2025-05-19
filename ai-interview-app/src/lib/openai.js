import { GlobalWorkerOptions } from "pdfjs-dist";

GlobalWorkerOptions.workerSrc = "/pdf.worker.mjs";

/**
 * Generates interview questions based on a given resume (PDF URL).
 * @param {string} resumeContent - The URL of the resume PDF.
 * @param {string} companyName
 * @param {string | null} industry
 * @param {string} jobDescription
 * @returns {Promise<string>} - A list of generated interview questions.
 */
export async function generateInterviewQuestions(resumeContent, companyName, industry, jobDescription, questionNumber) {
  const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY; // Securely store your API key
  const apiUrl = 'https://api.openai.com/v1/chat/completions'; // Or other endpoint

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not set in environment variables.');
  }

  try {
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
                                    - resume content: \n${resumeContent}\n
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
 * @param {string} resumeContent - The content of the resume PDF.
 * @param {string} companyName
 * @param {string | null} jobTitle
 * @param {string} jobDescription
 * @returns {Promise<string>} - A list of generated interview questions.
 */
export async function reformatResume(resumeContent, companyName, jobTitle, jobDescription) {
  const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY; // Securely store your API key
  const apiUrl = 'https://api.openai.com/v1/chat/completions'; // Or other endpoint

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not set in environment variables.');
  }

  try {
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
                      
                      ***Formatting and Styling***
                      -   Use only black font color and a white background.\n
                      -   Ensure the HTML is well-formatted, with proper indentation and line breaks, for readability.\n
                      -   Use semantic HTML5 elements (e.g., '<header>', '<main>', '<section>', '<article>', '<ul>', '<ol>').
                      -   Incorporate HTML styling, including:
                        -   Use of relative units (e.g., 'em', 'rem', 'vw', 'vh') for responsiveness.
                        -   A clean, sans-serif font (e.g., Arial, Helvetica, sans-serif).
                        -   Center the name and contact information at the top of the resume, the rest of the content should align to the left.
                        -   Use a horizontal rule (<hr>) to separate each major section (e.g., "Experience," "Education," "Skills").
                        -   Use  style="font-size: 1.4em; line-height: 1.5;" for the main title (name), style="font-size: 1.2em; line-height: 1.5;" for section titles, and style="font-size: 1em; line-height: 1.5;" for regular text.
                        -   Ensure there is no margin or padding applied to the main content areas.

                      ***Content Enhancement***\n
                      - Analyze the "job description" and identify key skills, responsibilities, and qualifications.\n
                      - Review the "resume content" and rephrase or emphasize existing information to better match the job description.\n
                      - If relevant, add or reorder sections to highlight the most pertinent qualifications for this specific role.\n
                      - Ensure action verbs are used effectively to describe accomplishments.\n
                      
                      ***Response Format***\n
                      - Only include the complete HTML content in your response.\n
                      - Start the response with \`<!DOCTYPE html>\` and end the response with \`</html>\`.\n
                      ***Job Title:*** ${jobTitle}\n
                      ***CompanyName:*** ${companyName}\n
                      ***Job Description:***\n
                      ${jobDescription}\n
                      ***Resume Content:***\n
                      ${resumeContent}`,
          },                
        ],
        temperature: 0.2,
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

/**
 * Generates interview questions based on a given resume (PDF URL).
 * @param {string} resumeContent - The content of the resume PDF.
 * @param {string} companyName
 * @param {string | null} jobTitle
 * @param {string} jobDescription
 * @returns {Promise<string>} - A list of generated interview questions.
 */
export async function generateCoverLetter(resumeContent, companyName, jobTitle, jobDescription) {
  const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY; // Securely store your API key
  const apiUrl = 'https://api.openai.com/v1/chat/completions'; // Or other endpoint

  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not set in environment variables.');
  }

  try {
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
            content: `You are an expert cover letter writer specializing in crafting compelling and tailored cover letters for job applications. Your goal is to generate a well-structured HTML cover letter that highlights the candidate's qualifications and enthusiasm for the specific role and company.`,
          },
          {
            role: `user`,
            content: `Please generate an HTML cover letter for a job application, highly tailored to the following job description and the provided resume content. The cover letter should express strong interest in the position at the specified company and clearly articulate how the candidate's skills and experience align with the job requirements.\n
                      
                      ***Key Elements to Include***
                      - A title "Application for ${jobTitle}" that is in bold, put one line of extra space beneath title and above salutation.
                      - A professional and courteous salutation addressing the hiring manager if the name is provided in the job description, otherwise use a general salutation (e.g., "Dear Hiring Team").
                      - A strong opening paragraph that clearly states the position being applied for and how the candidate learned about the opportunity.
                      - Multiple body paragraphs that highlight specific skills and experiences from the "resume content" that directly match the requirements and keywords mentioned in the "job description". Quantifiable achievements are highly encouraged.
                      - Express enthusiasm for the company ("CompanyName") and the "jobTitle", referencing any relevant understanding or interest.
                      - A concluding paragraph that reiterates interest in the position and expresses eagerness for an interview.
                      - A professional closing (e.g., "Sincerely," "Best regards,").
                      - The candidate's name.

                      ***HTML Structure and Basic Styling***
                      - Use semantic HTML5 elements (e.g., '<p>', '<div>').
                      - Keep the styling minimal and inline for potential email compatibility (if the user intends to copy-paste).
                      - Use a clean, readable sans-serif font (e.g., Arial, Helvetica, sans-serif) as the default.
                      - Ensure proper paragraph breaks for readability.

                      ***Content Tailoring***\n
                      - Analyze the "job description" to identify the most important qualifications and responsibilities.
                      - Review the "resume content" and select the most relevant experiences and skills to showcase.
                      - Rephrase accomplishments to directly address the needs outlined in the "job description".
                      - Demonstrate an understanding of how the candidate can contribute to "CompanyName".

                      ***Response Format***\n
                      - Only include the complete HTML content in your response.\n
                      - Start the response with \`<!DOCTYPE html>\` and end the response with \`</html>\`.\n
                      ***Job Title:*** ${jobTitle}\n
                      ***CompanyName:*** ${companyName}\n
                      ***Job Description:***\n
                      ${jobDescription}\n
                      ***Resume Content:***\n
                      ${resumeContent}`,
          },
        ],
        temperature: 0.3,
        // max_tokens: 1000, // Adjust as needed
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