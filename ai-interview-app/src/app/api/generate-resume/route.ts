import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

// Initialize OpenAI (Move this outside the handler for efficiency)
const openai = new OpenAI({
  apiKey: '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'//process.env.OPENAI_API_KEY, // Access server-side env variable
});

/**
 * Reformats a resume based on a given resume (PDF Content).
 * @param resumeContent - The Content of the resume PDF.
 * @param companyName
 * @param industry
 * @param jobDescription
 * @returns A string containing the reformatted resume.
 */
export async function POST(req: NextRequest): Promise<NextResponse> { // Changed to POST
  try {
    const { resumeContent, companyName, industry, jobDescription } = await req.json(); // Get data from request body

    //if (!process.env.OPENAI_API_KEY) {
      //return NextResponse.json(
        //{ error: 'OPENAI_API_KEY is not set in environment variables.' },
        //{ status: 500 }
      //);
    //}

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
                      ${resumeContent}`,
        },
      ],
      temperature: 0.3,
    });

    const result = openaiResponse.choices[0]?.message?.content;

    return NextResponse.json(result, { status: 200 }); // Return the string in a JSON response
  } catch (error: unknown) {
    console.error('Error calling OpenAI API:', error);
    return NextResponse.json(
      { error: 'Failed to reformat resume', details: error },
      { status: 500 }
    );
  }
}
