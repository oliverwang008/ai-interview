import OpenAI from 'openai';
import { getDocument } from 'pdfjs-dist';
// Get the version directly from the package.json.

const pdfjsVersion = require('pdfjs-dist/package.json').version;

const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

async function extractTextFromPdf(pdfUrl: string): Promise<string> {
  try {
    const loadingTask = getDocument(pdfUrl);
    const pdf = await loadingTask.promise;
    let fullText = '';

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      const pageText = textContent.items.map((item: any) => item.str).join(' ');
      fullText += pageText + '\n';
    }

    return fullText;
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    return '';
  }
}

export async function summarizeDocument(pdfUrl: string): Promise<string> {
  try {
    const pdfText = await extractTextFromPdf(pdfUrl);
    if (!pdfText) {
      return 'Could not extract text from PDF.';
    }

    const prompt = `Summarize the following text:\n\n${pdfText}\n\nSummary:`;
    const completion = await openai.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'gpt-3.5-turbo',
    });

    return completion.choices[0]?.message?.content || 'Summary could not be generated.';
  } catch (error) {
    console.error('Error summarizing document:', error);
    return 'An error occurred while summarizing the document.';
  }
}