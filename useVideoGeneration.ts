import { useState, useCallback } from 'react';
import { VideoConfig, VideoScript, GeneratedVideo } from '../types/video';
import { generateStructured, generateImageHigh, createChatCompletionHigh } from '@spring-new/ai';

interface GeneratedAssets {
  script?: VideoScript;
  images?: Array<{ url: string; prompt: string }>;
  audioFiles?: Array<{ url: string; text: string }>;
  videoClips?: Array<{ url: string; duration: number }>;
  finalVideo?: GeneratedVideo;
}

export function useVideoGeneration() {
  const [currentStep, setCurrentStep] = useState<string>('');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [script, setScript] = useState<VideoScript | undefined>();
  const [generatedAssets, setGeneratedAssets] = useState<GeneratedAssets>({});

  const updateProgress = (step: string, percent: number) => {
    setCurrentStep(step);
    setProgress(percent);
  };

  const generateScript = async (config: VideoConfig): Promise<VideoScript> => {
    updateProgress('script-generation', 10);

    const prompt = `Generate a video script for the following requirements:
    
Topic: ${config.topic}
Language: ${config.language}
Genre: ${config.genre}
Target Duration: ${config.targetDuration} minutes
Custom Script: ${config.scriptText || 'None - generate automatically'}

Create an engaging script with visual descriptions for each scene. If custom script is provided, enhance it with visual prompts and timing.`;

    const schema = {
      type: "object",
      properties: {
        title: { type: "string" },
        description: { type: "string" },
        hashtags: { type: "array", items: { type: "string" } },
        sentences: {
          type: "array",
          items: {
            type: "object",
            properties: {
              text: { type: "string" },
              duration_seconds: { type: "number" },
              visual_prompt: { type: "string" },
              voice_style: { type: "string" },
              sfx: { type: "array", items: { type: "string" } },
              caption_line: { type: "string" }
            },
            required: ["text", "duration_seconds", "visual_prompt", "voice_style", "caption_line"]
          }
        }
      },
      required: ["title", "description", "hashtags", "sentences"]
    };

    const result = await generateStructured({
      prompt,
      schema
    });

    const generatedScript = result.data as VideoScript;
    
    // Ensure durations sum to target
    const totalDuration = generatedScript.sentences.reduce((sum, s) => sum + s.duration_seconds, 0);
    const targetSeconds = config.targetDuration * 60;
    
    if (Math.abs(totalDuration - targetSeconds) > 10) {
      const scale = targetSeconds / totalDuration;
      generatedScript.sentences.forEach(s => {
        s.duration_seconds = Math.max(3, Math.round(s.duration_seconds * scale));
      });
    }

    setScript(generatedScript);
    return generatedScript;
  };

  const generateImages = async (script: VideoScript): Promise<Array<{ url: string; prompt: string }>> => {
    updateProgress('image-generation', 30);
    
    const images = [];
    
    for (let i = 0; i < script.sentences.length; i++) {
      const sentence = script.sentences[i];
      
      try {
        const imageResult = await generateImageHigh({
          prompt: `${sentence.visual_prompt}, cinematic quality, detailed, professional`,
          aspectRatio: "9:16"
        });
        
        images.push({
          url: imageResult.url,
          prompt: sentence.visual_prompt
        });
        
        // Update progress for each image
        const imageProgress = 30 + (40 * (i + 1) / script.sentences.length);
        setProgress(imageProgress);
        
      } catch (err) {
        console.error(`Failed to generate image for scene ${i + 1}:`, err);
        // Use a placeholder or retry logic
      }
    }
    
    return images;
  };

  const processVideo = async (script: VideoScript, images: Array<{ url: string; prompt: string }>): Promise<GeneratedVideo> => {
    updateProgress('video-assembly', 70);
    
    // Simulate video processing steps
    await new Promise(resolve => setTimeout(resolve, 2000));
    updateProgress('post-processing', 85);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    updateProgress('completed', 100);
    
    // In a real implementation, this would involve:
    // 1. Voice generation for each sentence
    // 2. Video clip creation with animations
    // 3. Audio mixing with background music
    // 4. Subtitle overlay
    // 5. Final video compilation
    
    const mockVideo: GeneratedVideo = {
      id: `video_${Date.now()}`,
      url: 'https://example.com/generated-video.mp4', // This would be the actual video URL
      duration: script.sentences.reduce((sum, s) => sum + s.duration_seconds, 0),
      size: 45000000, // 45MB
      format: 'mp4',
      thumbnail: images[0]?.url
    };
    
    return mockVideo;
  };

  const startGeneration = useCallback(async (config: VideoConfig) => {
    setIsProcessing(true);
    setError(null);
    setProgress(0);
    setGeneratedAssets({});
    
    try {
      // Step 1: Generate script
      const generatedScript = await generateScript(config);
      setGeneratedAssets(prev => ({ ...prev, script: generatedScript }));
      
      // Step 2: Generate images
      const images = await generateImages(generatedScript);
      setGeneratedAssets(prev => ({ ...prev, images }));
      
      // Step 3: Process video
      const finalVideo = await processVideo(generatedScript, images);
      setGeneratedAssets(prev => ({ ...prev, finalVideo }));
      
    } catch (err) {
      console.error('Video generation error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred during video generation');
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const cancelGeneration = useCallback(() => {
    setIsProcessing(false);
    setCurrentStep('');
    setProgress(0);
  }, []);

  return {
    currentStep,
    progress,
    error,
    isProcessing,
    script,
    generatedAssets,
    startGeneration,
    cancelGeneration
  };
}