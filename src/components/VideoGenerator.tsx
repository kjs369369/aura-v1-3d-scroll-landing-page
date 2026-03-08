import React, { useEffect, useState, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';

interface VideoGeneratorProps {
  onVideoGenerated: (videoUri: string) => void;
}

export default function VideoGenerator({ onVideoGenerated }: VideoGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const hasStarted = useRef(false);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;
    generateContent();
  }, []);

  const generateContent = async () => {
    setIsGenerating(true);
    setStatus('Checking API Key...');
    setError('');

    try {
      if (window.aistudio && window.aistudio.hasSelectedApiKey) {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
          setStatus('Please select an API key to continue.');
          await window.aistudio.openSelectKey();
        }
      }

      // Create a new instance right before making the call
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

      setStatus('Generating initial car image...');
      const startImageResponse = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            {
              text: 'A sleek, modern sports car, studio lighting, isolated on a pure black background (#000000). High quality, photorealistic, 8k resolution.',
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: '16:9',
            imageSize: '1K',
          },
        },
      });

      let startImageBase64 = '';
      for (const part of startImageResponse.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          startImageBase64 = part.inlineData.data;
          break;
        }
      }

      if (!startImageBase64) {
        throw new Error('Failed to generate start image.');
      }

      setStatus('Generating disassembled car image...');
      const endImageResponse = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: startImageBase64,
                mimeType: 'image/jpeg',
              },
            },
            {
              text: 'The same sports car, but completely disassembled into its individual parts, floating in mid-air like an exploded view diagram. Studio lighting, isolated on a pure black background (#000000). High quality, photorealistic, 8k resolution.',
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: '16:9',
            imageSize: '1K',
          },
        },
      });

      let endImageBase64 = '';
      for (const part of endImageResponse.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          endImageBase64 = part.inlineData.data;
          break;
        }
      }

      if (!endImageBase64) {
        throw new Error('Failed to generate end image.');
      }

      setStatus('Generating transition video (this may take a few minutes)...');
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'A smooth, slow-motion transition where the car smoothly disassembles into its individual parts, floating outwards. The background remains pure black.',
        image: {
          imageBytes: startImageBase64,
          mimeType: 'image/jpeg',
        },
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          lastFrame: {
            imageBytes: endImageBase64,
            mimeType: 'image/jpeg',
          },
          aspectRatio: '16:9',
        },
      });

      while (!operation.done) {
        await new Promise((resolve) => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
        setStatus('Still generating video... Please be patient.');
      }

      const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (!videoUri) {
        throw new Error('Failed to get video URI from operation.');
      }

      setStatus('Video generated successfully!');
      onVideoGenerated(videoUri);
    } catch (err: any) {
      console.error('Generation error:', err);
      setError(err.message || 'An error occurred during generation.');
      if (err.message?.includes('Requested entity was not found')) {
         if (window.aistudio && window.aistudio.openSelectKey) {
             await window.aistudio.openSelectKey();
         }
      }
    } finally {
      setIsGenerating(false);
    }
  };

  if (!isGenerating && !error) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 text-white backdrop-blur-sm">
      <div className="flex max-w-md flex-col items-center space-y-6 rounded-2xl border border-white/10 bg-zinc-900/50 p-8 text-center shadow-2xl">
        {isGenerating ? (
          <>
            <div className="relative h-16 w-16">
              <div className="absolute inset-0 animate-ping rounded-full border-2 border-emerald-500 opacity-20"></div>
              <div className="absolute inset-2 animate-spin rounded-full border-t-2 border-r-2 border-emerald-500"></div>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium tracking-tight">Crafting Experience</h3>
              <p className="text-sm text-zinc-400">{status}</p>
            </div>
          </>
        ) : error ? (
          <>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20 text-red-500">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-medium tracking-tight text-red-400">Generation Failed</h3>
              <p className="text-sm text-zinc-400">{error}</p>
            </div>
            <button
              onClick={() => {
                hasStarted.current = false;
                generateContent();
              }}
              className="rounded-full bg-white px-6 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
            >
              Try Again
            </button>
          </>
        ) : null}
      </div>
    </div>
  );
}
