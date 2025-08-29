export interface VideoConfig {
  topic: string
  scriptText?: string
  language: 'hi' | 'en' | 'ur' | 'hinglish'
  genre: 'storytelling' | 'horror' | 'mythology' | 'news' | 'documentary'
  targetDuration: number // in minutes
  aspectRatio: '9:16' | '16:9' | '1:1' | 'custom'
  customWidth?: number
  customHeight?: number
  subtitleStyle: 'minimal' | 'karaoke' | 'bold-outline' | 'drop-shadow' | 'custom'
  visualSource: 'ai-images' | 'stock-first' | 'hybrid'
  animationIntensity: 'low' | 'medium' | 'high' | 'custom'
  autoPublishYoutube: boolean
  watermark: boolean
  backgroundMusic: BackgroundMusicConfig
  animationEffects: AnimationEffectsConfig
  customSubtitleStyle?: CustomSubtitleStyle
  template?: VideoTemplate
  youtubeSettings?: YouTubeSettings
  // New advanced features
  colorGrading: ColorGradingConfig
  socialOptimization: SocialOptimizationConfig
  batchSettings?: BatchProcessingConfig
  analyticsTracking: AnalyticsConfig
  collaboration?: CollaborationConfig
}

export interface ColorGradingConfig {
  enabled: boolean
  preset: 'cinematic' | 'vintage' | 'vibrant' | 'moody' | 'bright' | 'dark' | 'custom'
  customSettings?: {
    brightness: number // -100 to 100
    contrast: number // -100 to 100
    saturation: number // -100 to 100
    warmth: number // -100 to 100 (cool to warm)
    tint: number // -100 to 100 (green to magenta)
    highlights: number // -100 to 100
    shadows: number // -100 to 100
    vibrance: number // -100 to 100
    clarity: number // -100 to 100
    vignette: number // 0 to 100
  }
  filters: {
    lut?: string // LUT file for color lookup
    filmGrain: boolean
    vintage: boolean
    blackAndWhite: boolean
    sepia: boolean
  }
}

export interface SocialOptimizationConfig {
  platforms: ('youtube' | 'tiktok' | 'instagram' | 'twitter' | 'linkedin' | 'facebook')[]
  autoResize: boolean
  platformSpecific: {
    [platform: string]: {
      aspectRatio: string
      maxDuration: number // seconds
      subtitleStyle: string
      thumbnailStyle: string
      hashtagStrategy: string[]
      titleFormat: string
    }
  }
}

export interface BatchProcessingConfig {
  enabled: boolean
  topics: string[]
  templateId?: string
  outputNaming: 'sequential' | 'topic-based' | 'custom'
  customNamingPattern?: string
  processingMode: 'parallel' | 'sequential'
  maxConcurrent: number
  autoPublish: boolean
  platformDistribution: {
    [platform: string]: boolean
  }
}

export interface AnalyticsConfig {
  enabled: boolean
  trackEngagement: boolean
  trackPerformance: boolean
  platforms: string[]
  metrics: {
    views: boolean
    likes: boolean
    shares: boolean
    comments: boolean
    watchTime: boolean
    clickThrough: boolean
    retention: boolean
  }
  reporting: {
    frequency: 'daily' | 'weekly' | 'monthly'
    email: boolean
    dashboard: boolean
  }
}

export interface CollaborationConfig {
  enabled: boolean
  workspaceId?: string
  permissions: {
    canEdit: string[]
    canReview: string[]
    canPublish: string[]
    canManage: string[]
  }
  reviewWorkflow: boolean
  approvalRequired: boolean
  commentSystem: boolean
  versionHistory: boolean
  realTimeEditing: boolean
}

export interface BackgroundMusicConfig {
  enabled: boolean
  track: string
  customUrl?: string
  volume: number
  fadeIn: number
  fadeOut: number
  duckingEnabled: boolean
  duckingLevel: number
  genre: 'cinematic' | 'ambient' | 'upbeat' | 'dramatic' | 'peaceful' | 'horror' | 'epic'
}

export interface AnimationEffectsConfig {
  type: 'preset' | 'custom'
  preset?: 'ken-burns' | 'parallax' | 'dramatic-zoom' | 'subtle-drift' | 'dynamic-shake'
  custom?: {
    zoom: {
      enabled: boolean
      startScale: number
      endScale: number
      direction: 'in' | 'out' | 'in-out'
    }
    pan: {
      enabled: boolean
      direction: 'left' | 'right' | 'up' | 'down' | 'circular'
      intensity: number
    }
    shake: {
      enabled: boolean
      intensity: number
      frequency: number
    }
    rotation: {
      enabled: boolean
      degrees: number
      direction: 'clockwise' | 'counter-clockwise'
    }
  }
}

export interface CustomSubtitleStyle {
  font: string
  fontSize: number
  color: string
  backgroundColor: string
  borderColor: string
  borderWidth: number
  shadowColor: string
  shadowOffset: {x: number; y: number}
  position: 'bottom' | 'center' | 'top'
  alignment: 'left' | 'center' | 'right'
  animation: 'none' | 'fade' | 'slide' | 'typewriter' | 'karaoke'
  timing: 'word' | 'sentence' | 'syllable'
}

export interface VideoTemplate {
  id: string
  name: string
  description: string
  category: string
  thumbnail: string
  config: Partial<VideoConfig>
  previewUrl?: string
}

export interface YouTubeSettings {
  enabled: boolean
  channelId?: string
  title?: string
  description?: string
  tags?: string[]
  category: string
  privacy: 'private' | 'unlisted' | 'public'
  scheduledPublish?: Date
  playlist?: string
  thumbnailUrl?: string
  monetization: boolean
}

export interface VideoScript {
  title: string
  description: string
  hashtags: string[]
  sentences: VideoSentence[]
}

export interface VideoSentence {
  text: string
  duration_seconds: number
  visual_prompt: string
  voice_style: string
  sfx?: string[]
  caption_line: string
}

export interface GeneratedVideo {
  id: string
  url: string
  duration: number
  size: number
  format: string
  thumbnail?: string
  analytics?: VideoAnalytics
  socialVersions?: {
    [platform: string]: {
      url: string
      size: number
      thumbnail: string
    }
  }
}

export interface VideoAnalytics {
  views: number
  likes: number
  shares: number
  comments: number
  watchTime: number
  retention: number[]
  clickThrough: number
  engagement: number
  platforms: {
    [platform: string]: {
      views: number
      engagement: number
      performance: 'low' | 'medium' | 'high'
    }
  }
}

export interface BatchJob {
  id: string
  name: string
  topics: string[]
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: number
  completed: number
  total: number
  videos: GeneratedVideo[]
  createdAt: Date
  completedAt?: Date
  config: VideoConfig
}

export interface TeamMember {
  id: string
  name: string
  email: string
  role: 'owner' | 'admin' | 'editor' | 'reviewer' | 'viewer'
  avatar?: string
  lastActive: Date
  permissions: string[]
}

export interface VideoProject {
  id: string
  name: string
  description: string
  videos: GeneratedVideo[]
  team: TeamMember[]
  createdBy: string
  createdAt: Date
  updatedAt: Date
  status: 'draft' | 'in-review' | 'approved' | 'published'
  comments: ProjectComment[]
}

export interface ProjectComment {
  id: string
  author: TeamMember
  content: string
  timestamp: Date
  resolved: boolean
  replies: ProjectComment[]
}

export interface MusicTrack {
  id: string
  name: string
  genre: string
  mood: string
  duration: number
  url: string
  preview: string
}