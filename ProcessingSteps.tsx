import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Loader2, Clock, FileText, Image, Mic, Video, Music } from 'lucide-react';
import { VideoConfig, VideoScript } from '../../types/video';

interface Props {
  currentStep: string;
  script?: VideoScript;
  config: VideoConfig;
  generatedAssets?: any;
}

export function ProcessingSteps({ currentStep, script, config, generatedAssets }: Props) {
  const steps = [
    {
      id: 'script-generation',
      title: 'Generating Script',
      description: 'Creating AI-powered script and scene breakdown',
      icon: FileText
    },
    {
      id: 'image-generation',
      title: 'Creating Visuals',
      description: 'Generating images for each scene',
      icon: Image
    },
    {
      id: 'audio-generation',
      title: 'Creating Audio',
      description: 'Generating voice-over and sound effects',
      icon: Mic
    },
    {
      id: 'video-assembly',
      title: 'Assembling Video',
      description: 'Combining visuals, audio, and effects',
      icon: Video
    },
    {
      id: 'post-processing',
      title: 'Final Processing',
      description: 'Adding subtitles, music, and final touches',
      icon: Music
    },
    {
      id: 'completed',
      title: 'Complete',
      description: 'Your video is ready!',
      icon: CheckCircle
    }
  ];

  const getStepStatus = (stepId: string) => {
    const stepIndex = steps.findIndex(s => s.id === stepId);
    const currentIndex = steps.findIndex(s => s.id === currentStep);
    
    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';
    return 'pending';
  };

  const getStepIcon = (step: any, status: string) => {
    const Icon = step.icon;
    
    if (status === 'completed') {
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    }
    if (status === 'active') {
      return <Loader2 className="w-5 h-5 animate-spin text-primary" />;
    }
    return <Icon className="w-5 h-5 text-muted-foreground" />;
  };

  const getStepBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="default" className="bg-green-500">Complete</Badge>;
      case 'active':
        return <Badge variant="default">Processing</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      {steps.map((step) => {
        const status = getStepStatus(step.id);
        
        return (
          <Card key={step.id} className={status === 'active' ? 'border-primary' : ''}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {getStepIcon(step, status)}
                  <div>
                    <h4 className="font-semibold">{step.title}</h4>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </div>
                {getStepBadge(status)}
              </div>

              {/* Show additional details for active/completed steps */}
              {step.id === 'script-generation' && script && status !== 'pending' && (
                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <h5 className="font-medium mb-2">Generated Script: {script.title}</h5>
                  <p className="text-sm text-muted-foreground">{script.description}</p>
                  <div className="mt-2">
                    <span className="text-xs text-muted-foreground">
                      {script.sentences.length} scenes • {Math.round(script.sentences.reduce((sum, s) => sum + s.duration_seconds, 0) / 60)} minutes
                    </span>
                  </div>
                </div>
              )}

              {step.id === 'image-generation' && generatedAssets?.images && status !== 'pending' && (
                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <span className="text-sm text-muted-foreground">
                    Generated {generatedAssets.images.length} images
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}