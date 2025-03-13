import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export async function generateInterviewQuestions(resumeUrl: string): Promise<string[]> {
  const prompt = `Generate 5 interview questions based on the resume content at: ${resumeUrl}`;
  const completion = await openai.chat.completions.create({
    messages: [{ role: 'user', content: prompt }],
    model: 'gpt-3.5-turbo',
  });
  const questionsString = completion.choices[0]?.message?.content || '';
  return questionsString.split('\n').filter((q) => q.trim() !== '');
}

export async function generateSampleAnswers(question: string, resumeUrl: string): Promise<string> {
  const prompt = `Generate a sample answer for the question "${question}" based on the resume content at: ${resumeUrl}`;
  const completion = await openai.chat.completions.create({
    messages: [{ role: 'user', content: prompt }],
    model: 'gpt-3.5-turbo',
  });
  return completion.choices[0]?.message?.content || '';
}