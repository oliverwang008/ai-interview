export const synthesizeSpeech = async (text: string) => {

    try {
      const apiKey = process.env.NEXT_PUBLIC_GOOGLE_CLOUD_API_KEY; // Replace with your API key
      const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

      const requestBody = {
        input: {
          text: text,
        },
        voice: {
          languageCode: 'en-US',
          name: 'en-US-Studio-O',
        },
        audioConfig: {
          audioEncoding: 'MP3',
          speakingRate: 0.9,
        },
      };

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const audioContent = data.audioContent;

      if (audioContent) {
        return`data:audio/mpeg;base64,${audioContent}`;
      } else {
        return 'No audio content received from API.';
      }
    } catch (error) {
      console.error('Error synthesizing speech:', error);
      return null;
    }
  };