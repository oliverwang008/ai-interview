import { NextResponse } from "next/server";
import textToSpeech, { protos } from "@google-cloud/text-to-speech";
import path from "path";
import fs from "fs";
import util from "util";

const client = new textToSpeech.TextToSpeechClient({credentials: JSON.parse(process.env.GOOGLE_CLOUD_CREDENTIALS as string),});

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json({ error: "Text is required." }, { status: 400 });
    }

    const request: protos.google.cloud.texttospeech.v1.ISynthesizeSpeechRequest = {
      input: { text },
      voice: { 
        languageCode: "en-US",
        name: "en-US-Studio-O",
      },
      audioConfig: { 
        audioEncoding: protos.google.cloud.texttospeech.v1.AudioEncoding.MP3,
        speakingRate: 0.9,
        effectsProfileId: ["telephony-class-application"]
     },
    };

    const [response] = await client.synthesizeSpeech(request);

    if (!response.audioContent) {
      throw new Error("No audio content returned.");
    }

    // Save the audio file in the `public` folder
    const fileName = `speech_${Date.now()}.mp3`;
    const filePath = path.join(process.cwd(), "public", fileName);
    const writeFile = util.promisify(fs.writeFile);
    await writeFile(filePath, response.audioContent, "binary");

    return NextResponse.json({ audioUrl: `/${fileName}` }, { status: 200 });
  } catch (error) {
    console.error("Error generating speech:", error);
    return NextResponse.json({ error: "Failed to generate speech." }, { status: 500 });
  }
}