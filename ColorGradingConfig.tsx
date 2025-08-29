import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { ColorGradingConfig } from '../../types/video'
import { Filter, Palette, Sun, Moon, Contrast, Eye, RefreshCw, Download, Upload } from 'lucide-react'

interface Props {
  config: ColorGradingConfig
  onChange: (config: ColorGradingConfig) => void
}

const colorPresets = [
  {
    id: 'cinematic',
    name: 'Cinematic',
    description: 'Film-like color grading with enhanced depth',
    preview: 'Warm highlights, deep shadows, enhanced contrast'
  },
  {
    id: 'vintage',
    name: 'Vintage',
    description: 'Nostalgic film look with warm tones',
    preview: 'Lifted shadows, warm tint, soft highlights'
  },
  {
    id: 'vibrant',
    name: 'Vibrant',
    description: 'Punchy colors with high saturation',
    preview: 'Enhanced saturation, bright colors, high clarity'
  },
  {
    id: 'moody',
    name: 'Moody',
    description: 'Dark and atmospheric mood',
    preview: 'Crushed blacks, cool tones, dramatic contrast'
  },
  {
    id: 'bright',
    name: 'Bright & Airy',
    description: 'Light and clean aesthetic',
    preview: 'Lifted exposure, reduced contrast, clean whites'
  },
  {
    id: 'dark',
    name: 'Dark & Dramatic',
    description: 'High contrast dramatic look',
    preview: 'Deep shadows, enhanced contrast, dramatic mood'
  }
]

const defaultCustomSettings = {
  brightness: 0,
  contrast: 0,
  saturation: 0,
  warmth: 0,
  tint: 0,
  highlights: 0,
  shadows: 0,
  vibrance: 0,
  clarity: 0,
  vignette: 0
}

export function ColorGradingConfig({ config, onChange }: Props) {
  const [activeTab, setActiveTab] = useState<'presets' | 'custom' | 'filters'>('presets')

  const updateConfig = (updates: Partial<ColorGradingConfig>) => {
    onChange({ ...config, ...updates })
  }

  const updateCustomSettings = (updates: any) => {
    const newCustomSettings = { 
      ...(config.customSettings || defaultCustomSettings), 
      ...updates 
    }
    updateConfig({ customSettings: newCustomSettings })
  }

  const updateFilters = (updates: any) => {
    const newFilters = { ...config.filters, ...updates }
    updateConfig({ filters: newFilters })
  }

  const resetCustomSettings = () => {
    updateConfig({ customSettings: defaultCustomSettings })
  }

  const selectedPreset = colorPresets.find(p => p.id === config.preset)
  const customSettings = config.customSettings || defaultCustomSettings

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter className="w-5 h-5" />
          Color Grading & Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Enable/Disable */}
        <div className="flex items-center justify-between">
          <div>
            <Label>Enable Color Grading</Label>
            <p className="text-sm text-muted-foreground">Enhance colors and mood with professional grading</p>
          </div>
          <Switch
            checked={config.enabled}
            onCheckedChange={enabled => updateConfig({ enabled })}
          />
        </div>

        {config.enabled && (
          <>
            <Tabs value={activeTab} onValueChange={(tab: any) => setActiveTab(tab)}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="presets">Color Presets</TabsTrigger>
                <TabsTrigger value="custom">Custom Grading</TabsTrigger>
                <TabsTrigger value="filters">Film Filters</TabsTrigger>
              </TabsList>

              <TabsContent value="presets" className="space-y-4 mt-4">
                <div>
                  <Label>Choose Color Preset</Label>
                  <Select value={config.preset} onValueChange={(preset: any) => updateConfig({ preset })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select color preset" />
                    </SelectTrigger>
                    <SelectContent>
                      {colorPresets.map(preset => (
                        <SelectItem key={preset.id} value={preset.id}>
                          <div>
                            <div className="font-medium">{preset.name}</div>
                            <div className="text-xs text-muted-foreground">{preset.description}</div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedPreset && (
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{selectedPreset.name}</h4>
                      <Button size="sm" variant="outline" className="gap-2">
                        <Eye className="w-4 h-4" />
                        Preview
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{selectedPreset.description}</p>
                    <Badge variant="secondary" className="text-xs">
                      {selectedPreset.preview}
                    </Badge>
                  </div>
                )}

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {colorPresets.map(preset => (
                    <Card 
                      key={preset.id} 
                      className={`cursor-pointer transition-all ${config.preset === preset.id ? 'ring-2 ring-primary' : 'hover:shadow-md'}`}
                      onClick={() => updateConfig({ preset: preset.id as any })}
                    >
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium text-sm">{preset.name}</h5>
                          {config.preset === preset.id && <Badge variant="default" className="text-xs">Active</Badge>}
                        </div>
                        
                        {/* Color preview gradient */}
                        <div className={`h-16 rounded-lg mb-2 ${getPresetGradient(preset.id)}`} />
                        
                        <p className="text-xs text-muted-foreground">{preset.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="custom" className="space-y-6 mt-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Custom Color Adjustments</h4>
                  <Button size="sm" variant="outline" onClick={resetCustomSettings} className="gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Reset
                  </Button>
                </div>

                {/* Basic Adjustments */}
                <div className="space-y-4 border rounded-lg p-4">
                  <h5 className="font-medium flex items-center gap-2">
                    <Sun className="w-4 h-4" />
                    Basic Adjustments
                  </h5>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Brightness</Label>
                        <span className="text-sm text-muted-foreground">{customSettings.brightness}</span>
                      </div>
                      <Slider
                        value={[customSettings.brightness]}
                        onValueChange={value => updateCustomSettings({ brightness: value[0] })}
                        min={-100}
                        max={100}
                        className="mb-1"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Contrast</Label>
                        <span className="text-sm text-muted-foreground">{customSettings.contrast}</span>
                      </div>
                      <Slider
                        value={[customSettings.contrast]}
                        onValueChange={value => updateCustomSettings({ contrast: value[0] })}
                        min={-100}
                        max={100}
                        className="mb-1"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Saturation</Label>
                        <span className="text-sm text-muted-foreground">{customSettings.saturation}</span>
                      </div>
                      <Slider
                        value={[customSettings.saturation]}
                        onValueChange={value => updateCustomSettings({ saturation: value[0] })}
                        min={-100}
                        max={100}
                        className="mb-1"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Vibrance</Label>
                        <span className="text-sm text-muted-foreground">{customSettings.vibrance}</span>
                      </div>
                      <Slider
                        value={[customSettings.vibrance]}
                        onValueChange={value => updateCustomSettings({ vibrance: value[0] })}
                        min={-100}
                        max={100}
                        className="mb-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Color Temperature */}
                <div className="space-y-4 border rounded-lg p-4">
                  <h5 className="font-medium flex items-center gap-2">
                    <Palette className="w-4 h-4" />
                    Color Temperature
                  </h5>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Warmth</Label>
                        <span className="text-sm text-muted-foreground">{customSettings.warmth}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <Moon className="w-4 h-4 text-blue-500" />
                        <Slider
                          value={[customSettings.warmth]}
                          onValueChange={value => updateCustomSettings({ warmth: value[0] })}
                          min={-100}
                          max={100}
                          className="flex-1"
                        />
                        <Sun className="w-4 h-4 text-orange-500" />
                      </div>
                      <p className="text-xs text-muted-foreground">Cool ← → Warm</p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Tint</Label>
                        <span className="text-sm text-muted-foreground">{customSettings.tint}</span>
                      </div>
                      <Slider
                        value={[customSettings.tint]}
                        onValueChange={value => updateCustomSettings({ tint: value[0] })}
                        min={-100}
                        max={100}
                        className="mb-1"
                      />
                      <p className="text-xs text-muted-foreground">Green ← → Magenta</p>
                    </div>
                  </div>
                </div>

                {/* Advanced Controls */}
                <div className="space-y-4 border rounded-lg p-4">
                  <h5 className="font-medium flex items-center gap-2">
                    <Contrast className="w-4 h-4" />
                    Advanced Controls
                  </h5>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Highlights</Label>
                        <span className="text-sm text-muted-foreground">{customSettings.highlights}</span>
                      </div>
                      <Slider
                        value={[customSettings.highlights]}
                        onValueChange={value => updateCustomSettings({ highlights: value[0] })}
                        min={-100}
                        max={100}
                        className="mb-1"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Shadows</Label>
                        <span className="text-sm text-muted-foreground">{customSettings.shadows}</span>
                      </div>
                      <Slider
                        value={[customSettings.shadows]}
                        onValueChange={value => updateCustomSettings({ shadows: value[0] })}
                        min={-100}
                        max={100}
                        className="mb-1"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Clarity</Label>
                        <span className="text-sm text-muted-foreground">{customSettings.clarity}</span>
                      </div>
                      <Slider
                        value={[customSettings.clarity]}
                        onValueChange={value => updateCustomSettings({ clarity: value[0] })}
                        min={-100}
                        max={100}
                        className="mb-1"
                      />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Label>Vignette</Label>
                        <span className="text-sm text-muted-foreground">{customSettings.vignette}</span>
                      </div>
                      <Slider
                        value={[customSettings.vignette]}
                        onValueChange={value => updateCustomSettings({ vignette: value[0] })}
                        min={0}
                        max={100}
                        className="mb-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Live Preview */}
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="font-medium flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Live Preview
                    </h5>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="gap-2">
                        <Download className="w-4 h-4" />
                        Export LUT
                      </Button>
                      <Button size="sm" variant="outline" className="gap-2">
                        <Upload className="w-4 h-4" />
                        Import LUT
                      </Button>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-lg h-32 mb-3" 
                       style={{ 
                         filter: `brightness(${1 + customSettings.brightness/100}) 
                                  contrast(${1 + customSettings.contrast/100}) 
                                  saturate(${1 + customSettings.saturation/100})` 
                       }} />
                  
                  <div className="text-xs text-muted-foreground">
                    Preview shows your color adjustments applied to a test gradient
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="filters" className="space-y-4 mt-4">
                <h4 className="font-medium">Film & Vintage Filters</h4>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <Label>Film Grain</Label>
                      <p className="text-xs text-muted-foreground">Adds texture</p>
                    </div>
                    <Switch
                      checked={config.filters.filmGrain}
                      onCheckedChange={filmGrain => updateFilters({ filmGrain })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <Label>Vintage</Label>
                      <p className="text-xs text-muted-foreground">Retro look</p>
                    </div>
                    <Switch
                      checked={config.filters.vintage}
                      onCheckedChange={vintage => updateFilters({ vintage })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <Label>Black & White</Label>
                      <p className="text-xs text-muted-foreground">Monochrome</p>
                    </div>
                    <Switch
                      checked={config.filters.blackAndWhite}
                      onCheckedChange={blackAndWhite => updateFilters({ blackAndWhite })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <Label>Sepia</Label>
                      <p className="text-xs text-muted-foreground">Warm brown</p>
                    </div>
                    <Switch
                      checked={config.filters.sepia}
                      onCheckedChange={sepia => updateFilters({ sepia })}
                    />
                  </div>
                </div>

                {/* Custom LUT Upload */}
                <div className="border rounded-lg p-4">
                  <h5 className="font-medium mb-3">Custom Color Lookup Table (LUT)</h5>
                  <div className="flex items-center gap-4">
                    <Button variant="outline" className="gap-2">
                      <Upload className="w-4 h-4" />
                      Upload LUT File
                    </Button>
                    <div className="text-sm text-muted-foreground">
                      Support for .cube, .3dl, and .lut files
                    </div>
                  </div>
                  {config.filters.lut && (
                    <div className="mt-3 p-2 bg-muted rounded flex items-center justify-between">
                      <span className="text-sm">Custom LUT loaded: {config.filters.lut}</span>
                      <Button size="sm" variant="ghost" onClick={() => updateFilters({ lut: undefined })}>
                        Remove
                      </Button>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </>
        )}
      </CardContent>
    </Card>
  )
}

function getPresetGradient(presetId: string): string {
  switch (presetId) {
    case 'cinematic':
      return 'bg-gradient-to-r from-orange-400 via-amber-500 to-yellow-600'
    case 'vintage':
      return 'bg-gradient-to-r from-amber-600 via-orange-500 to-red-400'
    case 'vibrant':
      return 'bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500'
    case 'moody':
      return 'bg-gradient-to-r from-slate-800 via-gray-700 to-blue-900'
    case 'bright':
      return 'bg-gradient-to-r from-sky-200 via-white to-pink-200'
    case 'dark':
      return 'bg-gradient-to-r from-gray-900 via-slate-800 to-black'
    default:
      return 'bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600'
  }
}