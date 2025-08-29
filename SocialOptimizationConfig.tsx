import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import type { SocialOptimizationConfig } from '../../types/video'
import { Share2, Instagram, Youtube, Twitter, Linkedin, Facebook, Monitor, Smartphone, Tablet } from 'lucide-react'

interface Props {
  config: SocialOptimizationConfig
  onChange: (config: SocialOptimizationConfig) => void
}

const socialPlatforms = [
  {
    id: 'youtube',
    name: 'YouTube',
    icon: Youtube,
    color: 'text-red-500',
    maxDuration: 43200, // 12 hours
    recommendedAspect: '16:9',
    features: ['Long-form content', 'Monetization', 'Analytics', 'Live streaming']
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: Smartphone,
    color: 'text-black',
    maxDuration: 600, // 10 minutes
    recommendedAspect: '9:16',
    features: ['Short-form vertical', 'Trending audio', 'Effects', 'Duets']
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: Instagram,
    color: 'text-pink-500',
    maxDuration: 900, // 15 minutes (Reels up to 90s)
    recommendedAspect: '9:16',
    features: ['Stories', 'Reels', 'IGTV', 'Feed posts']
  },
  {
    id: 'twitter',
    name: 'Twitter',
    icon: Twitter,
    color: 'text-blue-400',
    maxDuration: 140, // 2:20 minutes
    recommendedAspect: '16:9',
    features: ['Tweet threads', 'Moments', 'Spaces', 'Fleets']
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: Linkedin,
    color: 'text-blue-600',
    maxDuration: 600, // 10 minutes
    recommendedAspect: '16:9',
    features: ['Professional content', 'Company pages', 'Articles', 'Events']
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: Facebook,
    color: 'text-blue-500',
    maxDuration: 7200, // 2 hours
    recommendedAspect: '1:1',
    features: ['News feed', 'Stories', 'Groups', 'Pages']
  }
]

export function SocialOptimizationConfig({ config, onChange }: Props) {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(config.platforms)

  const updateConfig = (updates: Partial<SocialOptimizationConfig>) => {
    onChange({ ...config, ...updates })
  }

  const togglePlatform = (platformId: string) => {
    const newPlatforms = selectedPlatforms.includes(platformId)
      ? selectedPlatforms.filter(p => p !== platformId)
      : [...selectedPlatforms, platformId]
    
    setSelectedPlatforms(newPlatforms)
    updateConfig({ platforms: newPlatforms as any })
  }

  const updatePlatformSpecific = (platform: string, settings: any) => {
    const newPlatformSpecific = {
      ...config.platformSpecific,
      [platform]: {
        ...config.platformSpecific[platform],
        ...settings
      }
    }
    updateConfig({ platformSpecific: newPlatformSpecific })
  }

  const getOptimalSettings = (platformId: string) => {
    const platform = socialPlatforms.find(p => p.id === platformId)
    if (!platform) return null

    return {
      aspectRatio: platform.recommendedAspect,
      maxDuration: platform.maxDuration,
      subtitleStyle: platformId === 'tiktok' || platformId === 'instagram' ? 'karaoke' : 'minimal',
      thumbnailStyle: platformId === 'youtube' ? 'clickbait' : 'clean',
      hashtagStrategy: getHashtagStrategy(platformId),
      titleFormat: getTitleFormat(platformId)
    }
  }

  const getHashtagStrategy = (platformId: string): string[] => {
    switch (platformId) {
      case 'tiktok':
        return ['#fyp', '#viral', '#trending']
      case 'instagram':
        return ['#reels', '#explore', '#viral']
      case 'twitter':
        return ['Keep minimal', 'Use trending tags']
      case 'linkedin':
        return ['#professional', '#industry', '#insights']
      default:
        return ['#content', '#video']
    }
  }

  const getTitleFormat = (platformId: string): string => {
    switch (platformId) {
      case 'youtube':
        return 'SEO Optimized | Clear Value Proposition'
      case 'tiktok':
        return 'Hook + Question/Statement'
      case 'instagram':
        return 'Engaging Question + Emojis'
      case 'twitter':
        return 'Brief + Call to Action'
      case 'linkedin':
        return 'Professional Insight + Value'
      default:
        return 'Clear and Descriptive'
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Share2 className="w-5 h-5" />
          Social Media Optimization
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Platform Selection */}
        <div>
          <Label className="text-base font-medium mb-4 block">Target Platforms</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {socialPlatforms.map(platform => {
              const Icon = platform.icon
              const isSelected = selectedPlatforms.includes(platform.id)
              
              return (
                <Card 
                  key={platform.id}
                  className={`cursor-pointer transition-all ${isSelected ? 'ring-2 ring-primary' : 'hover:shadow-md'}`}
                  onClick={() => togglePlatform(platform.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-5 h-5 ${platform.color}`} />
                        <span className="font-medium">{platform.name}</span>
                      </div>
                      <Checkbox checked={isSelected} />
                    </div>
                    
                    <div className="space-y-1 text-xs text-muted-foreground">
                      <p>Max: {Math.floor(platform.maxDuration / 60)}min</p>
                      <p>Aspect: {platform.recommendedAspect}</p>
                    </div>
                    
                    <div className="mt-2">
                      <Badge variant="secondary" className="text-xs">
                        {platform.features[0]}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Auto-resize option */}
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div>
            <Label>Auto-resize for platforms</Label>
            <p className="text-sm text-muted-foreground">
              Automatically create optimized versions for each platform
            </p>
          </div>
          <Switch
            checked={config.autoResize}
            onCheckedChange={autoResize => updateConfig({ autoResize })}
          />
        </div>

        {/* Platform-specific settings */}
        {selectedPlatforms.length > 0 && (
          <div className="space-y-4">
            <Label className="text-base font-medium">Platform-Specific Settings</Label>
            
            {selectedPlatforms.map(platformId => {
              const platform = socialPlatforms.find(p => p.id === platformId)
              const Icon = platform?.icon || Share2
              const currentSettings = config.platformSpecific[platformId] || {}
              const optimalSettings = getOptimalSettings(platformId)
              
              return (
                <Card key={platformId}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Icon className={`w-4 h-4 ${platform?.color}`} />
                      {platform?.name} Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Aspect Ratio</Label>
                        <Select 
                          value={currentSettings.aspectRatio || optimalSettings?.aspectRatio}
                          onValueChange={aspectRatio => updatePlatformSpecific(platformId, { aspectRatio })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="9:16">9:16 (Vertical)</SelectItem>
                            <SelectItem value="16:9">16:9 (Horizontal)</SelectItem>
                            <SelectItem value="1:1">1:1 (Square)</SelectItem>
                            <SelectItem value="4:5">4:5 (Instagram)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label>Max Duration (seconds)</Label>
                        <Input
                          type="number"
                          value={currentSettings.maxDuration || optimalSettings?.maxDuration}
                          onChange={e => updatePlatformSpecific(platformId, { maxDuration: parseInt(e.target.value) })}
                          max={platform?.maxDuration}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Subtitle Style</Label>
                        <Select 
                          value={currentSettings.subtitleStyle || optimalSettings?.subtitleStyle}
                          onValueChange={subtitleStyle => updatePlatformSpecific(platformId, { subtitleStyle })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="minimal">Minimal</SelectItem>
                            <SelectItem value="karaoke">Karaoke</SelectItem>
                            <SelectItem value="bold-outline">Bold Outline</SelectItem>
                            <SelectItem value="drop-shadow">Drop Shadow</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label>Thumbnail Style</Label>
                        <Select 
                          value={currentSettings.thumbnailStyle || optimalSettings?.thumbnailStyle}
                          onValueChange={thumbnailStyle => updatePlatformSpecific(platformId, { thumbnailStyle })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="clean">Clean & Simple</SelectItem>
                            <SelectItem value="clickbait">Eye-catching</SelectItem>
                            <SelectItem value="branded">Branded</SelectItem>
                            <SelectItem value="minimal">Minimal</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label>Title Format</Label>
                      <Input
                        placeholder={optimalSettings?.titleFormat}
                        value={currentSettings.titleFormat || ''}
                        onChange={e => updatePlatformSpecific(platformId, { titleFormat: e.target.value })}
                      />
                    </div>

                    {/* Platform-specific optimization tips */}
                    <div className="p-3 bg-muted rounded-lg">
                      <h5 className="font-medium text-sm mb-2">Optimization Tips for {platform?.name}</h5>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {platform?.features.map((feature, idx) => (
                          <li key={idx}>• {feature}</li>
                        ))}
                      </ul>
                      {optimalSettings?.hashtagStrategy && (
                        <div className="mt-2">
                          <span className="text-xs font-medium">Recommended hashtags: </span>
                          <span className="text-xs text-muted-foreground">
                            {optimalSettings.hashtagStrategy.join(', ')}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Auto-optimize button */}
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => updatePlatformSpecific(platformId, optimalSettings)}
                      className="w-full"
                    >
                      Apply Optimal Settings for {platform?.name}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Preview section */}
        {selectedPlatforms.length > 0 && (
          <div className="border rounded-lg p-4">
            <h5 className="font-medium mb-3">Multi-Platform Preview</h5>
            <div className="grid grid-cols-3 gap-4">
              {selectedPlatforms.slice(0, 3).map(platformId => {
                const platform = socialPlatforms.find(p => p.id === platformId)
                const settings = config.platformSpecific[platformId] || getOptimalSettings(platformId)
                
                return (
                  <div key={platformId} className="text-center">
                    <div className="text-xs text-muted-foreground mb-2">{platform?.name}</div>
                    <div 
                      className={`bg-gradient-to-b from-blue-400 to-purple-500 rounded mx-auto mb-2 ${
                        settings?.aspectRatio === '9:16' ? 'w-12 h-20' :
                        settings?.aspectRatio === '1:1' ? 'w-16 h-16' :
                        'w-20 h-12'
                      }`}
                    />
                    <div className="text-xs text-muted-foreground">
                      {settings?.aspectRatio}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}