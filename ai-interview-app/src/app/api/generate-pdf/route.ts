
//app/api/generate-pdf/route.ts
import { NextRequest, NextResponse } from 'next/server';
import puppeteer from 'puppeteer-core';
import chromium from '@sparticuz/chromium';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const { html } = await req.json();

    if (!html || typeof html !== 'string') {
      return NextResponse.json({ error: 'Missing or invalid HTML content' }, { status: 400 });
    }

    const browser = await puppeteer.launch({
      headless: chromium.headless, // Use the headless setting from chromium
      args: chromium.args, // Use the recommended args for serverless
      defaultViewport: chromium.defaultViewport,
      executablePath: await chromium.executablePath(), // Path to the browser executable
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: false,
      margin: { top: '20mm', bottom: '20mm', left: '20mm', right: '20mm'},
    });

    await browser.close();

    const headers = new Headers();
    headers.set('Content-Type', 'application/pdf');
    headers.set('Content-Disposition', `attachment; filename="generated.pdf"`);
    headers.set('Content-Length', pdfBuffer.length.toString());

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: headers,
    });
  } catch (err) {
    console.error('PDF generation failed:', err);
    return NextResponse.json({ error: `Internal Server Error: ${err}` }, { status: 500 });
  }
}