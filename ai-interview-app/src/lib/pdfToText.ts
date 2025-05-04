import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';

GlobalWorkerOptions.workerSrc = "/pdf.worker.mjs";

/**
 * Fetches and extracts text from a given PDF URL.
 * @param pdfUrl - The URL of the PDF file.
 * @returns Extracted text content.
 */
export async function extractTextFromPDF(pdfUrl: string): Promise<string> {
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