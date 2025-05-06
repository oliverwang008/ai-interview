import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { PassThrough, Readable } from 'stream';

const openai = new OpenAI({
  apiKey: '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'//process.env.OPENAI_API_KEY,
});

/**
 * Converts text to speech using OpenAI's API and returns the audio stream.
 *
 * @param {string} text - The text to convert to speech.
 * @returns {Promise<Readable | null>} - A Promise that resolves to a Readable stream of the audio, or null on error.
 */
async function textToSpeech(text: string): Promise<Readable | null> {
    try {
        const response = await openai.audio.speech.create({
            model: "gpt-4o-mini-tts", // Or tts-1-hd
            voice: "nova", // Or other supported voices like 'onyx', 'nova', 'shimmer'
            input: text,
            instructions: "Speak in a friendly and fast tone as a job interviewer",
        });

        //  openai.audio.speech.create returns a Blob, not a ReadableStream in the server environment.
        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const stream = new PassThrough();
        stream.end(buffer);

        return stream;

    } catch (error) {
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
        const contentType = 'audio/mpeg'; //  'audio/mp3'

        // Stream the audio data directly in the NextResponse
        return new NextResponse(audioStream as any, { // eslint-disable-line @typescript-eslint/no-explicit-any
            headers: {
                'Content-Type': contentType,
            },
        });
    } catch (error: unknown) {
        return NextResponse.json({ error: `An error occurred: ${error}` }, { status: 500 });
    }
}
