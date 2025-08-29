import type React from 'react'
import {useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Textarea} from '@/components/ui/textarea'
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select'
import {Switch} from '@/components/ui/switch'
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs'
import {BackgroundMusicConfig} from './BackgroundMusicConfig'
import {AnimationEffectsConfig} from './AnimationEffectsConfig'
import {SubtitleStylingConfig} from './SubtitleStylingConfig'
import {YouTubeIntegration} from './YouTubeIntegration'
import {ColorGradingConfig} from './ColorGradingConfig'
import {SocialOptimizationConfig} from './SocialOptimizationConfig'
import type {VideoConfig, VideoTemplate} from '../../types/video'
import {Video, Palette, ArrowLeft, Music, Zap, Type, Youtube, Filter, Share2} from 'lucide-react'

interface Props {
 onSubmit: (config: VideoConfig) => void
 selectedTemplate?: VideoTemplate | null
 onBack: () => void
}

export function VideoConfigForm({onSubmit, selectedTemplate, onBack}: Props) {
 const [config, setConfig] = useState<Partial<VideoConfig>>(() => {
  const defaultConfig = {
   language: 'hi' as const,
   genre: 'storytelling' as const,
   targetDuration: 5,
   aspectRatio: '9:16' as const,
   subtitleStyle: 'bold-outline' as const,
   visualSource: 'ai-images' as const,
   animationIntensity: 'medium' as const,
   autoPublishYoutube: false,
   watermark: false,
   customWidth: 1080,
   customHeight: 1920,
   // Enhanced features with defaults
   backgroundMusic: {
    enabled: false,
    track: '',
    volume: 50,
    fadeIn: 2,
    fadeOut: 2,
    duckingEnabled: true,
    duckingLevel: 70,
    genre: 'ambient' as const
   },
   animationEffects: {
    type: 'preset' as const,
    preset: 'ken-burns' as const
   },
   youtubeSettings: {
    enabled: false,
    category: '24',
    privacy: 'private' as const,
    monetization: false
   },
   // New advanced features
   colorGrading: {
    enabled: false,
    preset: 'cinematic' as const,
    filters: {
     filmGrain: false,
     vintage: false,
     blackAndWhite: false,
     sepia: false
    }
   },
   socialOptimization: {
    platforms: ['youtube'] as const,
    autoResize: true,
    platformSpecific: {}
   },
   analyticsTracking: {
    enabled: true,
    trackEngagement: true,
    trackPerformance: true,
    platforms: ['youtube'],
    metrics: {
     views: true,
     likes: true,
     shares: true,
     comments: true,
     watchTime: true,
     clickThrough: true,
     retention: true
    },
    reporting: {
     frequency: 'weekly' as const,
     email: false,
     dashboard: true
    }
   }
  }

  // Apply template config if selected, ensuring no undefined values
  if (selectedTemplate?.config) {
   return {
    ...defaultConfig,
    ...selectedTemplate.config,
    backgroundMusic: {
     ...defaultConfig.backgroundMusic,
     ...selectedTemplate.config.backgroundMusic
    },
    animationEffects: {
     ...defaultConfig.animationEffects,
     ...selectedTemplate.config.animationEffects
    },
    youtubeSettings: {
     ...defaultConfig.youtubeSettings,
     ...selectedTemplate.config.youtubeSettings
    },
    colorGrading: {
     ...defaultConfig.colorGrading,
     ...selectedTemplate.config.colorGrading
    },
    socialOptimization: {
     ...defaultConfig.socialOptimization,
     ...selectedTemplate.config.socialOptimization
    },
    analyticsTracking: {
     ...defaultConfig.analyticsTracking,
     ...selectedTemplate.config.analyticsTracking
    }
   }
  }

  return defaultConfig
 })

 const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  if (config.topic) {
   onSubmit(config as VideoConfig)
  }
 }

 const updateConfig = (updates: Partial<VideoConfig>) => {
  setConfig(prev => ({...prev, ...updates}))
 }

 // Helper function to safely handle numeric inputs
 const handleNumericInput = (value: string, field: string) => {
  const numValue = parseInt(value, 10)
  if (!isNaN(numValue)) {
   updateConfig({[field]: numValue})
  }
 }

 return (
  <form onSubmit={handleSubmit} className="space-y-6">
   {/* Header with template info and back button */}
   <div className="flex items-center justify-between">
    <div className="flex items-center gap-4">
     <Button type="button" variant="outline" size="sm" onClick={onBack} className="gap-2">
      <ArrowLeft className="w-4 h-4" />
      Back to Templates
     </Button>
     {selectedTemplate && (
      <div className="flex items-center gap-2">
       <span className="text-sm text-muted-foreground">Using template:</span>
       <span className="font-medium">{selectedTemplate.name}</span>
      </div>
     )}
    </div>
   </div>

   <Tabs defaultValue="content" className="w-full">
    <TabsList className="grid w-full grid-cols-7">
     <TabsTrigger value="content" className="flex items-center gap-1">
      <Video className="w-4 h-4" />
      Content
     </TabsTrigger>
     <TabsTrigger value="filters" className="flex items-center gap-1">
      <Filter className="w-4 h-4" />
      Filters
     </TabsTrigger>
     <TabsTrigger value="music" className="flex items-center gap-1">
      <Music className="w-4 h-4" />
      Audio
     </TabsTrigger>
     <TabsTrigger value="animation" className="flex items-center gap-1">
      <Zap className="w-4 h-4" />
      Animation
     </TabsTrigger>
     <TabsTrigger value="subtitles" className="flex items-center gap-1">
      <Type className="w-4 h-4" />
      Subtitles
     </TabsTrigger>
     <TabsTrigger value="social" className="flex items-center gap-1">
      <Share2 className="w-4 h-4" />
      Social
     </TabsTrigger>
     <TabsTrigger value="publishing" className="flex items-center gap-1">
      <Youtube className="w-4 h-4" />
      Publishing
     </TabsTrigger>
    </TabsList>

    <TabsContent value="content" className="space-y-6">
     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Content Configuration */}
      <Card>
       <CardHeader>
        <CardTitle className="flex items-center gap-2">
         <Video className="w-5 h-5" />
         Content & Script
        </CardTitle>
       </CardHeader>
       <CardContent className="space-y-4">
        <div>
         <Label htmlFor="topic">Topic / Subject</Label>
         <Input 
          id="topic" 
          placeholder="e.g., हनुमान की शक्तियां, Horror Story, Tech News..." 
          value={config.topic || ''} 
          onChange={e => updateConfig({topic: e.target.value})} 
          required 
         />
        </div>

        <div>
         <Label htmlFor="scriptText">Custom Script (Optional)</Label>
         <Textarea 
          id="scriptText" 
          placeholder="Leave empty to auto-generate script from topic..." 
          value={config.scriptText || ''} 
          onChange={e => updateConfig({scriptText: e.target.value})} 
          rows={4} 
         />
        </div>

        <div className="grid grid-cols-2 gap-4">
         <div>
          <Label>Language</Label>
          <Select value={config.language} onValueChange={(value: any) => updateConfig({language: value})}>
           <SelectTrigger>
            <SelectValue />
           </SelectTrigger>
           <SelectContent>
            <SelectItem value="hi">Hindi</SelectItem>
            <SelectItem value="en">English</SelectItem>
            <SelectItem value="ur">Urdu</SelectItem>
            <SelectItem value="hinglish">Hinglish</SelectItem>
           </SelectContent>
          </Select>
         </div>

         <div>
          <Label>Genre</Label>
          <Select value={config.genre} onValueChange={(value: any) => updateConfig({genre: value})}>
           <SelectTrigger>
            <SelectValue />
           </SelectTrigger>
           <SelectContent>
            <SelectItem value="storytelling">Storytelling</SelectItem>
            <SelectItem value="horror">Horror</SelectItem>
            <SelectItem value="mythology">Mythology</SelectItem>
            <SelectItem value="news">News</SelectItem>
            <SelectItem value="documentary">Documentary</SelectItem>
           </SelectContent>
          </Select>
         </div>
        </div>

        <div>
         <Label>Target Duration (minutes)</Label>
         <Input 
          type="number" 
          min="1" 
          max="30" 
          value={config.targetDuration?.toString() || '5'} 
          onChange={e => handleNumericInput(e.target.value, 'targetDuration')} 
         />
        </div>
       </CardContent>
      </Card>

      {/* Visual Configuration */}
      <Card>
       <CardHeader>
        <CardTitle className="flex items-center gap-2">
         <Palette className="w-5 h-5" />
         Visual Settings
        </CardTitle>
       </CardHeader>
       <CardContent className="space-y-4">
        <div>
         <Label>Aspect Ratio</Label>
         <Select value={config.aspectRatio} onValueChange={(value: any) => updateConfig({aspectRatio: value})}>
          <SelectTrigger>
           <SelectValue />
          </SelectTrigger>
          <SelectContent>
           <SelectItem value="9:16">9:16 (Portrait/Mobile)</SelectItem>
           <SelectItem value="16:9">16:9 (Landscape/Desktop)</SelectItem>
           <SelectItem value="1:1">1:1 (Square)</SelectItem>
           <SelectItem value="custom">Custom</SelectItem>
          </SelectContent>
         </Select>
        </div>

        {config.aspectRatio === 'custom' && (
         <div className="grid grid-cols-2 gap-4">
          <div>
           <Label>Width</Label>
           <Input 
            type="number" 
            value={config.customWidth?.toString() || '1080'} 
            onChange={e => handleNumericInput(e.target.value, 'customWidth')} 
           />
          </div>
          <div>
           <Label>Height</Label>
           <Input 
            type="number" 
            value={config.customHeight?.toString() || '1920'} 
            onChange={e => handleNumericInput(e.target.value, 'customHeight')} 
           />
          </div>
         </div>
        )}

        <div>
         <Label>Visual Source</Label>
         <Select value={config.visualSource} onValueChange={(value: any) => updateConfig({visualSource: value})}>
          <SelectTrigger>
           <SelectValue />
          </SelectTrigger>
          <SelectContent>
           <SelectItem value="ai-images">AI Generated Images</SelectItem>
           <SelectItem value="stock-first">Stock Images First</SelectItem>
           <SelectItem value="hybrid">Hybrid (AI + Stock)</SelectItem>
          </SelectContent>
         </Select>
        </div>

        <div className="flex items-center justify-between">
         <div>
          <Label>Add Watermark</Label>
          <p className="text-sm text-muted-foreground">Disable for personal use</p>
         </div>
         <Switch checked={config.watermark} onCheckedChange={checked => updateConfig({watermark: checked})} />
        </div>
       </CardContent>
      </Card>
     </div>
    </TabsContent>

    <TabsContent value="filters">
     {config.colorGrading && (
      <ColorGradingConfig 
       config={config.colorGrading} 
       onChange={colorGrading => updateConfig({colorGrading})} 
      />
     )}
    </TabsContent>

    <TabsContent value="music">
     {config.backgroundMusic && (
      <BackgroundMusicConfig 
       config={config.backgroundMusic} 
       onChange={backgroundMusic => updateConfig({backgroundMusic})} 
      />
     )}
    </TabsContent>

    <TabsContent value="animation">
     {config.animationEffects && (
      <AnimationEffectsConfig 
       config={config.animationEffects} 
       onChange={animationEffects => updateConfig({animationEffects})} 
      />
     )}
    </TabsContent>

    <TabsContent value="subtitles">
     <SubtitleStylingConfig 
      style={config.subtitleStyle!} 
      customStyle={config.customSubtitleStyle} 
      onChange={(subtitleStyle, customSubtitleStyle) => updateConfig({subtitleStyle, customSubtitleStyle})} 
     />
    </TabsContent>

    <TabsContent value="social">
     {config.socialOptimization && (
      <SocialOptimizationConfig 
       config={config.socialOptimization} 
       onChange={socialOptimization => updateConfig({socialOptimization})} 
      />
     )}
    </TabsContent>

    <TabsContent value="publishing">
     {config.youtubeSettings && (
      <YouTubeIntegration 
       settings={config.youtubeSettings} 
       onChange={youtubeSettings => updateConfig({youtubeSettings})} 
      />
     )}
    </TabsContent>
   </Tabs>

   <div className="flex justify-center pt-6">
    <Button type="submit" size="lg" className="px-8 gap-2">
     <Video className="w-4 h-4" />
     Generate Professional Video
    </Button>
   </div>
  </form>
 )
}