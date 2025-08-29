import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { BackgroundMusicConfig } from '../../types/video'
import { Music, Volume2, VolumeX, Volume1, PlayCircle, PauseCircle } from 'lucide-react'
import { useState } from 'react'

interface Props {
  config: BackgroundMusicConfig
  onChange: (config: BackgroundMusicConfig) => void
}

const musicTracks = [
  { id: 'epic-orchestral', name: 'Epic Orchestral', genre: 'epic', mood: 'dramatic', duration: 180 },
  { id: 'dark-ambient', name: 'Dark Ambient', genre: 'horror', mood: 'suspenseful', duration: 240 },
  { id: 'corporate-clean', name: 'Corporate Clean', genre: 'ambient', mood: 'professional', duration: 200 },
  { id: 'peaceful-piano', name: 'Peaceful Piano', genre: 'peaceful', mood: 'calm', duration: 160 },
  { id: 'cinematic-drama', name: 'Cinematic Drama', genre: 'cinematic', mood: 'emotional', duration: 220 },
  { id: 'upbeat-modern', name: 'Upbeat Modern', genre: 'upbeat', mood: 'energetic', duration: 150 },
  { id: 'mystical-world', name: 'Mystical World', genre: 'ambient', mood: 'mysterious', duration: 190 }
]

export function BackgroundMusicConfig({ config, onChange }: Props) {
  const [isPlaying, setIsPlaying] = useState<string | null>(null)
  const [customUrl, setCustomUrl] = useState(config.customUrl || '')

  const updateConfig = (updates: Partial<BackgroundMusicConfig>) => {
    onChange({ ...config, ...updates })
  }

  const handlePlayPause = (trackId: string) => {
    if (isPlaying === trackId) {
      setIsPlaying(null)
      // Stop audio playback
    } else {
      setIsPlaying(trackId)
      // Start audio playback
    }
  }

  const selectedTrack = musicTracks.find(track => track.id === config.track)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Music className="w-5 h-5" />
          Background Music & Audio
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Enable/Disable */}
        <div className="flex items-center justify-between">
          <div>
            <Label>Enable Background Music</Label>
            <p className="text-sm text-muted-foreground">Add music to enhance your video</p>
          </div>
          <Switch 
            checked={config.enabled} 
            onCheckedChange={(enabled) => updateConfig({ enabled })}
          />
        </div>

        {config.enabled && (
          <>
            {/* Track Selection */}
            <div className="space-y-4">
              <Label>Music Track</Label>
              <Select value={config.track} onValueChange={(track) => updateConfig({ track })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a music track" />
                </SelectTrigger>
                <SelectContent>
                  {musicTracks.map(track => (
                    <SelectItem key={track.id} value={track.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{track.name}</span>
                        <div className="flex items-center gap-2 ml-4">
                          <Badge variant="secondary" className="text-xs">{track.mood}</Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={(e) => {
                              e.preventDefault()
                              handlePlayPause(track.id)
                            }}
                            className="h-6 w-6 p-0"
                          >
                            {isPlaying === track.id ? (
                              <PauseCircle className="w-4 h-4" />
                            ) : (
                              <PlayCircle className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                  <SelectItem value="custom">Custom URL</SelectItem>
                </SelectContent>
              </Select>

              {selectedTrack && (
                <div className="flex items-center gap-4 p-3 bg-muted rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{selectedTrack.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {selectedTrack.genre} • {selectedTrack.mood} • {Math.floor(selectedTrack.duration / 60)}:{(selectedTrack.duration % 60).toString().padStart(2, '0')}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handlePlayPause(selectedTrack.id)}
                    className="gap-2"
                  >
                    {isPlaying === selectedTrack.id ? (
                      <><PauseCircle className="w-4 h-4" /> Pause</>
                    ) : (
                      <><PlayCircle className="w-4 h-4" /> Preview</>
                    )}
                  </Button>
                </div>
              )}

              {config.track === 'custom' && (
                <div>
                  <Label htmlFor="custom-url">Custom Music URL</Label>
                  <Input
                    id="custom-url"
                    placeholder="https://example.com/music.mp3"
                    value={customUrl}
                    onChange={(e) => {
                      setCustomUrl(e.target.value)
                      updateConfig({ customUrl: e.target.value })
                    }}
                  />
                </div>
              )}
            </div>

            {/* Volume Control */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Music Volume</Label>
                <span className="text-sm text-muted-foreground">{config.volume}%</span>
              </div>
              <div className="flex items-center gap-3">
                <VolumeX className="w-4 h-4 text-muted-foreground" />
                <Slider
                  value={[config.volume]}
                  onValueChange={(value) => updateConfig({ volume: value[0] })}
                  max={100}
                  step={5}
                  className="flex-1"
                />
                <Volume2 className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>

            {/* Fade Settings */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Fade In (seconds)</Label>
                <Slider
                  value={[config.fadeIn]}
                  onValueChange={(value) => updateConfig({ fadeIn: value[0] })}
                  max={10}
                  step={0.5}
                  className="mt-2"
                />
                <span className="text-xs text-muted-foreground">{config.fadeIn}s</span>
              </div>
              <div>
                <Label>Fade Out (seconds)</Label>
                <Slider
                  value={[config.fadeOut]}
                  onValueChange={(value) => updateConfig({ fadeOut: value[0] })}
                  max={10}
                  step={0.5}
                  className="mt-2"
                />
                <span className="text-xs text-muted-foreground">{config.fadeOut}s</span>
              </div>
            </div>

            {/* Audio Ducking */}
            <div className="space-y-4 border-t pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Audio Ducking</Label>
                  <p className="text-sm text-muted-foreground">Automatically lower music volume during voice narration</p>
                </div>
                <Switch 
                  checked={config.duckingEnabled} 
                  onCheckedChange={(duckingEnabled) => updateConfig({ duckingEnabled })}
                />
              </div>

              {config.duckingEnabled && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Ducking Level</Label>
                    <span className="text-sm text-muted-foreground">{config.duckingLevel}%</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Volume1 className="w-4 h-4 text-muted-foreground" />
                    <Slider
                      value={[config.duckingLevel]}
                      onValueChange={(value) => updateConfig({ duckingLevel: value[0] })}
                      max={100}
                      step={5}
                      className="flex-1"
                    />
                    <VolumeX className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Higher values reduce music more during voice narration
                  </p>
                </div>
              )}
            </div>

            {/* Genre Auto-Selection */}
            <div className="border-t pt-4">
              <Label>Music Genre</Label>
              <p className="text-sm text-muted-foreground mb-3">
                Current genre: <Badge variant="outline">{config.genre}</Badge>
              </p>
              <Select 
                value={config.genre} 
                onValueChange={(genre: any) => updateConfig({ genre })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cinematic">Cinematic</SelectItem>
                  <SelectItem value="ambient">Ambient</SelectItem>
                  <SelectItem value="upbeat">Upbeat</SelectItem>
                  <SelectItem value="dramatic">Dramatic</SelectItem>
                  <SelectItem value="peaceful">Peaceful</SelectItem>
                  <SelectItem value="horror">Horror</SelectItem>
                  <SelectItem value="epic">Epic</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}