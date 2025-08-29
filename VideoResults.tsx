import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { VideoConfig, GeneratedVideo } from '../../types/video';
import { Download, Play, Youtube, Share, RefreshCw, Clock, Film, FileText } from 'lucide-react';

interface Props {
  video: GeneratedVideo;
  config: VideoConfig;
  onStartNew: () => void;
}

export function VideoResults({ video, config, onStartNew }: Props) {
  const formatFileSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleDownload = () => {
    // In a real implementation, this would trigger the actual download
    window.open(video.url, '_blank');
  };

  const handleYouTubeUpload = () => {
    // Implementation for YouTube upload
    console.log('Uploading to YouTube...');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Check out my AI-generated video!',
        url: video.url
      });
    } else {
      navigator.clipboard.writeText(video.url);
    }
  };

  return (
    <div className="space-y-6">
      {/* Video Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Film className="w-5 h-5" />
            Your Video is Ready!
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
            {video.thumbnail ? (
              <div className="relative w-full h-full">
                <img 
                  src={video.thumbnail} 
                  alt="Video thumbnail" 
                  className="w-full h-full object-cover rounded-lg"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button size="lg" className="rounded-full w-16 h-16">
                    <Play className="w-8 h-8" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <Film className="w-16 h-16 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">Video Preview</p>
              </div>
            )}
          </div>

          {/* Video Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <Clock className="w-5 h-5 text-muted-foreground mx-auto mb-1" />
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="font-semibold">{formatDuration(video.duration)}</p>
            </div>
            <div className="text-center">
              <FileText className="w-5 h-5 text-muted-foreground mx-auto mb-1" />
              <p className="text-sm text-muted-foreground">Size</p>
              <p className="font-semibold">{formatFileSize(video.size)}</p>
            </div>
            <div className="text-center">
              <Film className="w-5 h-5 text-muted-foreground mx-auto mb-1" />
              <p className="text-sm text-muted-foreground">Format</p>
              <p className="font-semibold">{video.format.toUpperCase()}</p>
            </div>
            <div className="text-center">
              <Badge variant="secondary" className="mx-auto">
                {config.aspectRatio}
              </Badge>
              <p className="text-sm text-muted-foreground mt-1">Aspect Ratio</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 justify-center">
            <Button onClick={handleDownload} className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Download Video
            </Button>
            
            {config.autoPublishYoutube && (
              <Button onClick={handleYouTubeUpload} variant="outline" className="flex items-center gap-2">
                <Youtube className="w-4 h-4" />
                Upload to YouTube
              </Button>
            )}
            
            <Button onClick={handleShare} variant="outline" className="flex items-center gap-2">
              <Share className="w-4 h-4" />
              Share
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Configuration Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Generation Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Content</h4>
              <div className="space-y-1 text-sm">
                <p><span className="text-muted-foreground">Topic:</span> {config.topic}</p>
                <p><span className="text-muted-foreground">Language:</span> {config.language}</p>
                <p><span className="text-muted-foreground">Genre:</span> {config.genre}</p>
                <p><span className="text-muted-foreground">Duration:</span> {config.targetDuration} minutes</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Style</h4>
              <div className="space-y-1 text-sm">
                <p><span className="text-muted-foreground">Visuals:</span> {config.visualSource}</p>
                <p><span className="text-muted-foreground">Animation:</span> {config.animationIntensity}</p>
                <p><span className="text-muted-foreground">Subtitles:</span> {config.subtitleStyle}</p>
                <p><span className="text-muted-foreground">Watermark:</span> {config.watermark ? 'Yes' : 'No'}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Create New Video */}
      <div className="flex justify-center">
        <Button onClick={onStartNew} variant="outline" size="lg" className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Create Another Video
        </Button>
      </div>
    </div>
  );
}