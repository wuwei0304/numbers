import { GoogleGenAI, Modality } from "@google/genai";
import { decode, decodeAudioData } from "./audioUtils";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Text Generation for encouraging the child
export const generatePraise = async (context: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a cheerful teacher for a 4-year-old. The child just ${context}. Give a very short, super enthusiastic 1-sentence praise. Keep it simple language.`,
    });
    return response.text || "Good job!";
  } catch (error) {
    console.error("Text Gen Error", error);
    return "Yay! Great job!";
  }
};

// TTS Service
export const playTextToSpeech = async (text: string, voiceName: 'Kore' | 'Puck' = 'Puck') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) return;

    const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const outputNode = outputAudioContext.createGain();
    
    const audioBuffer = await decodeAudioData(
      decode(base64Audio),
      outputAudioContext,
      24000,
      1
    );

    const source = outputAudioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(outputNode);
    source.connect(outputAudioContext.destination);
    source.start();

  } catch (error) {
    console.error("TTS Error", error);
  }
};
