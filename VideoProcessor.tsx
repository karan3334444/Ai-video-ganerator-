import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { VideoConfig, VideoScript, GeneratedVideo } from '../../types/video';
import { ProcessingSteps } from './ProcessingSteps';
import { useVideoGeneration } from '../../hooks/useVideoGeneration';
import { Loader2, AlertCircle } from 'lucide-react';

interface Props {
  config: VideoConfig;
  onComplete: (video: GeneratedVideo) => void;
}

export function VideoProcessor({ config, onComplete }: Props) {
  const {
    currentStep,
    progress,
    error,
    isProcessing,
    script,
    generatedAssets,
    startGeneration,
    cancelGeneration
  } = useVideoGeneration();

  useEffect(() => {
    if (config) {
      startGeneration(config);
    }
  }, [config]);

  useEffect(() => {
    if (currentStep === 'completed' && generatedAssets?.finalVideo) {
      onComplete(generatedAssets.finalVideo);
    }
  }, [currentStep, generatedAssets]);

  if (error) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Generation Failed</h3>
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => startGeneration(config)}>
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating Your Video
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Overall Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
            
            {isProcessing && (
              <div className="flex justify-center">
                <Button variant="outline" onClick={cancelGeneration}>
                  Cancel Generation
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Steps */}
      <ProcessingSteps 
        currentStep={currentStep}
        script={script}
        config={config}
        generatedAssets={generatedAssets}
      />
    </div>
  );
}