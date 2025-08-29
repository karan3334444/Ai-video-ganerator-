import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { AnimationEffectsConfig } from '../../types/video'
import { Zap, Move, RotateCw, Maximize, Eye, PlayCircle } from 'lucide-react'

interface Props {
  config: AnimationEffectsConfig
  onChange: (config: AnimationEffectsConfig) => void
}

const presetAnimations = [
  {
    id: 'ken-burns',
    name: 'Ken Burns',
    description: 'Classic slow zoom and pan effect',
    preview: 'Gentle zoom in with slight pan movement'
  },
  {
    id: 'parallax',
    name: 'Parallax',
    description: 'Multi-layer depth effect',
    preview: 'Layered movement creating depth illusion'
  },
  {
    id: 'dramatic-zoom',
    name: 'Dramatic Zoom',
    description: 'Intense zoom for dramatic impact',
    preview: 'Fast zoom in/out for dramatic scenes'
  },
  {
    id: 'subtle-drift',
    name: 'Subtle Drift',
    description: 'Minimal movement for professional look',
    preview: 'Very gentle movement, perfect for news'
  },
  {
    id: 'dynamic-shake',
    name: 'Dynamic Shake',
    description: 'Camera shake for action scenes',
    preview: 'Controlled shake for tension and action'
  }
]

export function AnimationEffectsConfig({ config, onChange }: Props) {
  const updateConfig = (updates: Partial<AnimationEffectsConfig>) => {
    onChange({ ...config, ...updates })
  }

  const updateCustomConfig = (section: string, updates: any) => {
    const newCustom = {
      ...config.custom,
      [section]: {
        ...config.custom?.[section],
        ...updates
      }
    }
    updateConfig({ custom: newCustom })
  }

  const initializeCustomConfig = () => {
    if (!config.custom) {
      updateConfig({
        type: 'custom',
        custom: {
          zoom: { enabled: true, startScale: 1.0, endScale: 1.1, direction: 'in' },
          pan: { enabled: false, direction: 'right', intensity: 30 },
          shake: { enabled: false, intensity: 10, frequency: 2 },
          rotation: { enabled: false, degrees: 2, direction: 'clockwise' }
        }
      })
    } else {
      updateConfig({ type: 'custom' })
    }
  }

  const selectedPreset = presetAnimations.find(p => p.id === config.preset)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Animation Effects
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Animation Type Selection */}
        <div>
          <Label>Animation Type</Label>
          <Tabs value={config.type} onValueChange={(type: any) => updateConfig({ type })}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="preset">Preset Effects</TabsTrigger>
              <TabsTrigger value="custom">Custom Effects</TabsTrigger>
            </TabsList>

            <TabsContent value="preset" className="space-y-4 mt-4">
              <Select 
                value={config.preset} 
                onValueChange={(preset: any) => updateConfig({ preset })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Choose animation preset" />
                </SelectTrigger>
                <SelectContent>
                  {presetAnimations.map(animation => (
                    <SelectItem key={animation.id} value={animation.id}>
                      <div>
                        <div className="font-medium">{animation.name}</div>
                        <div className="text-xs text-muted-foreground">{animation.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {selectedPreset && (
                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{selectedPreset.name}</h4>
                    <Button size="sm" variant="outline" className="gap-2">
                      <PlayCircle className="w-4 h-4" />
                      Preview
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{selectedPreset.description}</p>
                  <Badge variant="secondary" className="text-xs">
                    {selectedPreset.preview}
                  </Badge>
                </div>
              )}
            </TabsContent>

            <TabsContent value="custom" className="space-y-6 mt-4">
              {!config.custom && (
                <div className="text-center py-6">
                  <Button onClick={initializeCustomConfig} className="gap-2">
                    <Zap className="w-4 h-4" />
                    Setup Custom Animation
                  </Button>
                </div>
              )}

              {config.custom && (
                <>
                  {/* Zoom Controls */}
                  <div className="space-y-4 border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Maximize className="w-4 h-4" />
                        <Label>Zoom Effect</Label>
                      </div>
                      <Switch
                        checked={config.custom.zoom.enabled}
                        onCheckedChange={(enabled) => updateCustomConfig('zoom', { enabled })}
                      />
                    </div>

                    {config.custom.zoom.enabled && (
                      <div className="space-y-4 ml-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Start Scale</Label>
                            <Slider
                              value={[config.custom.zoom.startScale]}
                              onValueChange={(value) => updateCustomConfig('zoom', { startScale: value[0] })}
                              min={0.5}
                              max={2.0}
                              step={0.1}
                              className="mt-2"
                            />
                            <span className="text-xs text-muted-foreground">{config.custom.zoom.startScale}x</span>
                          </div>
                          <div>
                            <Label>End Scale</Label>
                            <Slider
                              value={[config.custom.zoom.endScale]}
                              onValueChange={(value) => updateCustomConfig('zoom', { endScale: value[0] })}
                              min={0.5}
                              max={2.0}
                              step={0.1}
                              className="mt-2"
                            />
                            <span className="text-xs text-muted-foreground">{config.custom.zoom.endScale}x</span>
                          </div>
                        </div>
                        <div>
                          <Label>Zoom Direction</Label>
                          <Select
                            value={config.custom.zoom.direction}
                            onValueChange={(direction) => updateCustomConfig('zoom', { direction })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="in">Zoom In</SelectItem>
                              <SelectItem value="out">Zoom Out</SelectItem>
                              <SelectItem value="in-out">Zoom In then Out</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Pan Controls */}
                  <div className="space-y-4 border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Move className="w-4 h-4" />
                        <Label>Pan Movement</Label>
                      </div>
                      <Switch
                        checked={config.custom.pan.enabled}
                        onCheckedChange={(enabled) => updateCustomConfig('pan', { enabled })}
                      />
                    </div>

                    {config.custom.pan.enabled && (
                      <div className="space-y-4 ml-6">
                        <div>
                          <Label>Pan Direction</Label>
                          <Select
                            value={config.custom.pan.direction}
                            onValueChange={(direction) => updateCustomConfig('pan', { direction })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="left">Pan Left</SelectItem>
                              <SelectItem value="right">Pan Right</SelectItem>
                              <SelectItem value="up">Pan Up</SelectItem>
                              <SelectItem value="down">Pan Down</SelectItem>
                              <SelectItem value="circular">Circular</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label>Pan Intensity</Label>
                          <Slider
                            value={[config.custom.pan.intensity]}
                            onValueChange={(value) => updateCustomConfig('pan', { intensity: value[0] })}
                            max={100}
                            className="mt-2"
                          />
                          <span className="text-xs text-muted-foreground">{config.custom.pan.intensity}%</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Shake Controls */}
                  <div className="space-y-4 border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        <Label>Camera Shake</Label>
                      </div>
                      <Switch
                        checked={config.custom.shake.enabled}
                        onCheckedChange={(enabled) => updateCustomConfig('shake', { enabled })}
                      />
                    </div>

                    {config.custom.shake.enabled && (
                      <div className="space-y-4 ml-6">
                        <div>
                          <Label>Shake Intensity</Label>
                          <Slider
                            value={[config.custom.shake.intensity]}
                            onValueChange={(value) => updateCustomConfig('shake', { intensity: value[0] })}
                            max={100}
                            className="mt-2"
                          />
                          <span className="text-xs text-muted-foreground">{config.custom.shake.intensity}%</span>
                        </div>
                        <div>
                          <Label>Shake Frequency</Label>
                          <Slider
                            value={[config.custom.shake.frequency]}
                            onValueChange={(value) => updateCustomConfig('shake', { frequency: value[0] })}
                            min={0.5}
                            max={10}
                            step={0.5}
                            className="mt-2"
                          />
                          <span className="text-xs text-muted-foreground">{config.custom.shake.frequency} Hz</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Rotation Controls */}
                  <div className="space-y-4 border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <RotateCw className="w-4 h-4" />
                        <Label>Rotation Effect</Label>
                      </div>
                      <Switch
                        checked={config.custom.rotation.enabled}
                        onCheckedChange={(enabled) => updateCustomConfig('rotation', { enabled })}
                      />
                    </div>

                    {config.custom.rotation.enabled && (
                      <div className="space-y-4 ml-6">
                        <div>
                          <Label>Rotation Degrees</Label>
                          <Slider
                            value={[config.custom.rotation.degrees]}
                            onValueChange={(value) => updateCustomConfig('rotation', { degrees: value[0] })}
                            min={0}
                            max={45}
                            className="mt-2"
                          />
                          <span className="text-xs text-muted-foreground">{config.custom.rotation.degrees}°</span>
                        </div>
                        <div>
                          <Label>Rotation Direction</Label>
                          <Select
                            value={config.custom.rotation.direction}
                            onValueChange={(direction) => updateCustomConfig('rotation', { direction })}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="clockwise">Clockwise</SelectItem>
                              <SelectItem value="counter-clockwise">Counter-clockwise</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Preview Button */}
                  <div className="flex justify-center pt-4">
                    <Button variant="outline" className="gap-2">
                      <Eye className="w-4 h-4" />
                      Preview Custom Animation
                    </Button>
                  </div>
                </>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  )
}