import { NextResponse } from 'next/server';
import { PassThrough, Readable } from 'stream';

//  No longer need OpenAI import
// import OpenAI from 'openai';

// const openai = new OpenAI({
//   apiKey: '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'//process.env.OPENAI_API_KEY,
// });

const OPENAI_API_KEY = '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';

/**
 * Converts text to speech using OpenAI's API by sending a direct fetch request.
 *
 * @param {string} text - The text to convert to speech.
 * @returns {Promise<Readable | null>} - A Promise that resolves to a Readable stream of the audio, or null on error.
 */
async function textToSpeech(text: string): Promise<Readable | null> {
    try {
        const url = 'https://api.openai.com/v1/audio/speech';
        const headers = {
            'Authorization': `Bearer ${OPENAI_API_KEY}`,
            'Content-Type': 'application/json',
        };
        const body = JSON.stringify({
            model: "gpt-4o-mini-tts", // Or tts-1-hd
            voice: "nova", // Or other supported voices like 'onyx', 'nova', 'shimmer'
            input: text,
            instructions: "Speak in a friendly and fast tone as a job interviewer",
        });

        const response = await fetch(url, {
            method: 'POST',
            headers: headers,
            body: body,
        });

        if (!response.ok) {
            const errorData = await response.json(); // Attempt to get error details
            console.error('OpenAI API error:', errorData);
            throw new Error(`OpenAI API request failed: ${response.status} - ${response.statusText}`);
        }

        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Create a new Readable stream from the Buffer
        const stream = new PassThrough();
        stream.end(buffer);
        return stream;

    } catch (error: unknown) {
        console.error('Error generating speech:', error);
        return null;
    }
}

/**
 * Handles the API request to convert text to speech using OpenAI.
 *
 * @param {Request} request - The incoming HTTP request.
 * @returns {Promise<NextResponse>} - A Promise that resolves to a Next.js response containing the audio data.
 */
export async function POST(request: Request): Promise<NextResponse> {
    try {
        const { text } = await request.json();

        if (!text) {
            return NextResponse.json({ error: 'Text parameter is required' }, { status: 400 });
        }

        const audioStream = await textToSpeech(text);

        if (!audioStream) {
            return NextResponse.json({ error: 'Failed to generate audio' }, { status: 500 });
        }

        // Set the appropriate content type for the audio data.
        const contentType = 'audio/mpeg';

        // Stream the audio data directly in the NextResponse
        return new NextResponse(audioStream as any, { // eslint-disable-line @typescript-eslint/no-explicit-any
            headers: {
                'Content-Type': contentType,
            },
        });
    } catch (error: unknown) {
        return NextResponse.json({ error: error}, { status: 500 });
    }
}