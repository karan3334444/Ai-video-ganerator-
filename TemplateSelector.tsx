import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { VideoTemplate } from '../../types/video'
import { Play, Crown, Star, Sparkles, Search, ArrowRight } from 'lucide-react'

interface Props {
  onSelect: (template: VideoTemplate | null) => void
  onSkip: () => void
}

const templates: VideoTemplate[] = [
  {
    id: 'mythology-epic',
    name: 'Mythology Epic',
    description: 'Dramatic storytelling with cinematic visuals and epic music',
    category: 'mythology',
    thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    config: {
      genre: 'mythology',
      backgroundMusic: {
        enabled: true,
        track: 'epic-orchestral',
        volume: 40,
        fadeIn: 3,
        fadeOut: 5,
        duckingEnabled: true,
        duckingLevel: 70,
        genre: 'epic'
      },
      animationEffects: {
        type: 'preset',
        preset: 'dramatic-zoom'
      },
      subtitleStyle: 'bold-outline'
    }
  },
  {
    id: 'horror-thriller',
    name: 'Horror Thriller',
    description: 'Suspenseful atmosphere with dark visuals and haunting audio',
    category: 'horror',
    thumbnail: 'https://images.unsplash.com/photo-1520637836862-4d197d17c92a?w=400',
    config: {
      genre: 'horror',
      backgroundMusic: {
        enabled: true,
        track: 'dark-ambient',
        volume: 30,
        fadeIn: 5,
        fadeOut: 3,
        duckingEnabled: true,
        duckingLevel: 80,
        genre: 'horror'
      },
      animationEffects: {
        type: 'preset',
        preset: 'dynamic-shake'
      },
      subtitleStyle: 'drop-shadow'
    }
  },
  {
    id: 'news-modern',
    name: 'Modern News',
    description: 'Professional news format with clean graphics and clear audio',
    category: 'news',
    thumbnail: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400',
    config: {
      genre: 'news',
      backgroundMusic: {
        enabled: true,
        track: 'corporate-clean',
        volume: 25,
        fadeIn: 1,
        fadeOut: 2,
        duckingEnabled: true,
        duckingLevel: 90,
        genre: 'ambient'
      },
      animationEffects: {
        type: 'preset',
        preset: 'subtle-drift'
      },
      subtitleStyle: 'minimal'
    }
  },
  {
    id: 'storytelling-warm',
    name: 'Warm Storytelling',
    description: 'Cozy narrative style with gentle animations and soothing music',
    category: 'storytelling',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    config: {
      genre: 'storytelling',
      backgroundMusic: {
        enabled: true,
        track: 'peaceful-piano',
        volume: 35,
        fadeIn: 4,
        fadeOut: 4,
        duckingEnabled: true,
        duckingLevel: 65,
        genre: 'peaceful'
      },
      animationEffects: {
        type: 'preset',
        preset: 'ken-burns'
      },
      subtitleStyle: 'karaoke'
    }
  },
  {
    id: 'documentary-cinematic',
    name: 'Cinematic Documentary',
    description: 'Professional documentary style with dramatic visuals',
    category: 'documentary',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400',
    config: {
      genre: 'documentary',
      backgroundMusic: {
        enabled: true,
        track: 'cinematic-drama',
        volume: 45,
        fadeIn: 3,
        fadeOut: 3,
        duckingEnabled: true,
        duckingLevel: 75,
        genre: 'cinematic'
      },
      animationEffects: {
        type: 'preset',
        preset: 'parallax'
      },
      subtitleStyle: 'bold-outline'
    }
  },
  {
    id: 'custom-blank',
    name: 'Custom Setup',
    description: 'Start from scratch with full customization options',
    category: 'custom',
    thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400',
    config: {
      backgroundMusic: {
        enabled: false,
        track: '',
        volume: 50,
        fadeIn: 2,
        fadeOut: 2,
        duckingEnabled: true,
        duckingLevel: 70,
        genre: 'ambient'
      },
      animationEffects: {
        type: 'preset',
        preset: 'ken-burns'
      },
      subtitleStyle: 'bold-outline'
    }
  }
]

export function TemplateSelector({ onSelect, onSkip }: Props) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Templates' },
    { id: 'mythology', name: 'Mythology' },
    { id: 'horror', name: 'Horror' },
    { id: 'news', name: 'News' },
    { id: 'storytelling', name: 'Storytelling' },
    { id: 'documentary', name: 'Documentary' },
    { id: 'custom', name: 'Custom' }
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleTemplateSelect = (template: VideoTemplate) => {
    onSelect(template)
  }

  const getPremiumBadge = (templateId: string) => {
    const premiumTemplates = ['mythology-epic', 'documentary-cinematic']
    return premiumTemplates.includes(templateId)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">Choose a Video Template</h2>
        <p className="text-muted-foreground">Get started quickly with professionally designed templates, or create your own from scratch</p>
      </div>

      {/* Search and Skip */}
      <div className="flex items-center gap-4">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
          <Input
            placeholder="Search templates..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" onClick={onSkip} className="flex items-center gap-2">
          Skip Templates
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>

      {/* Categories */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-7">
          {categories.map(category => (
            <TabsTrigger key={category.id} value={category.id} className="text-xs">
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map(template => (
              <Card key={template.id} className="group cursor-pointer hover:shadow-lg transition-all">
                <CardHeader className="pb-3">
                  <div className="relative">
                    <img 
                      src={template.thumbnail} 
                      alt={template.name}
                      className="w-full h-32 object-cover rounded-md"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-md flex items-center justify-center">
                      <Button size="sm" className="gap-2">
                        <Play className="w-4 h-4" />
                        Preview
                      </Button>
                    </div>
                    {getPremiumBadge(template.id) && (
                      <Badge className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-500">
                        <Crown className="w-3 h-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="flex items-center gap-2 text-base">
                    {template.name}
                    {template.category === 'custom' && <Sparkles className="w-4 h-4 text-blue-500" />}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground mb-4">{template.description}</p>
                  
                  {/* Template Features */}
                  <div className="space-y-2 mb-4">
                    {template.config.backgroundMusic?.enabled && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">
                          Music: {template.config.backgroundMusic.genre}
                        </Badge>
                      </div>
                    )}
                    {template.config.animationEffects?.preset && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">
                          Animation: {template.config.animationEffects.preset}
                        </Badge>
                      </div>
                    )}
                  </div>

                  <Button 
                    onClick={() => handleTemplateSelect(template)}
                    className="w-full"
                    variant={template.category === 'custom' ? 'outline' : 'default'}
                  >
                    {template.category === 'custom' ? 'Start Custom' : 'Use Template'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <div className="text-muted-foreground">
            <Search className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>No templates found matching your search.</p>
            <Button variant="link" onClick={() => setSearchQuery('')} className="mt-2">
              Clear search
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}