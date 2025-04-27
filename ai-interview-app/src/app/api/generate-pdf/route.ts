import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

// Ensure this is a server-side only file.  Amplify will deploy it as a Lambda function.
export const runtime = 'nodejs'; // Or 'edge', but ensure Chromium is available if using edge

export async function POST(req: NextRequest) {
  try {
    const { html } = await req.json();

    if (!html || typeof html !== 'string') {
      return NextResponse.json({ error: 'Missing or invalid HTML content' }, { status: 400 });
    }

    // Launch a headless Chromium browser
    const browser = await puppeteer.launch({
      headless: chromium.headless, // Use headless mode for server-side
      executablePath: await chromium.executablePath(), // Get the correct Chromium path
      args: chromium.args, // Pass Chromium arguments
      defaultViewport: chromium.defaultViewport,
    });

    // Create a new page in the browser
    const page = await browser.newPage();

    // Set the HTML content of the page
    await page.setContent(html, {
      waitUntil: 'networkidle0', // Wait for network to be idle
    });

    // Generate the PDF
    const pdfBuffer = await page.pdf({
      format: 'A4', // Set the PDF format
      printBackground: true, // Include background colors and images
      margin: {
        top: '10mm',
        bottom: '10mm',
        left: '10mm',
        right: '10mm',
      },
    });

    // Close the browser
    await browser.close();

    // Set response headers for PDF download
    const headers = new Headers({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename=generated.pdf',
      'Content-Length': pdfBuffer.length.toString(),
    });

    // Return the PDF as a buffer in the response
    return new NextResponse(pdfBuffer, {
      headers,
      status: 200,
    });
  } catch (error) {
    // Handle errors during PDF generation
    console.error('Error generating PDF:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF', details: error },
      { status: 500 }
    );
  }
}