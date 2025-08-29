import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { CustomSubtitleStyle } from '../../types/video'
import { Type, Eye, Palette, MousePointer } from 'lucide-react'

interface Props {
  style: 'minimal' | 'karaoke' | 'bold-outline' | 'drop-shadow' | 'custom'
  customStyle?: CustomSubtitleStyle
  onChange: (style: any, customStyle?: CustomSubtitleStyle) => void
}

const presetStyles = {
  minimal: {
    name: 'Minimal',
    description: 'Clean, simple text without effects',
    preview: 'Simple white text on transparent background'
  },
  karaoke: {
    name: 'Karaoke',
    description: 'Word-by-word highlighting effect',
    preview: 'Words highlight as they are spoken'
  },
  'bold-outline': {
    name: 'Bold Outline',
    description: 'Bold text with colored outline',
    preview: 'Bold white text with black outline'
  },
  'drop-shadow': {
    name: 'Drop Shadow',
    description: 'Text with subtle drop shadow',
    preview: 'Text with soft shadow behind'
  }
}

const fontOptions = [
  'Arial', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins', 
  'Inter', 'Nunito', 'Source Sans Pro', 'Ubuntu'
]

const colorPresets = [
  { name: 'White', value: '#FFFFFF' },
  { name: 'Black', value: '#000000' },
  { name: 'Yellow', value: '#FFD700' },
  { name: 'Red', value: '#FF4444' },
  { name: 'Blue', value: '#4A90E2' },
  { name: 'Green', value: '#2ECC71' },
]

export function SubtitleStylingConfig({ style, customStyle, onChange }: Props) {
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets')

  const defaultCustomStyle: CustomSubtitleStyle = {
    font: 'Arial',
    fontSize: 24,
    color: '#FFFFFF',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderColor: '#000000',
    borderWidth: 2,
    shadowColor: 'rgba(0,0,0,0.8)',
    shadowOffset: { x: 2, y: 2 },
    position: 'bottom',
    alignment: 'center',
    animation: 'fade',
    timing: 'word'
  }

  const updateCustomStyle = (updates: Partial<CustomSubtitleStyle>) => {
    const newStyle = { ...customStyle || defaultCustomStyle, ...updates }
    onChange('custom', newStyle)
  }

  const handlePresetSelect = (presetStyle: string) => {
    onChange(presetStyle as any)
  }

  const currentCustomStyle = customStyle || defaultCustomStyle

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Type className="w-5 h-5" />
          Subtitle Styling
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Tabs value={activeTab} onValueChange={(tab: any) => setActiveTab(tab)}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="presets">Preset Styles</TabsTrigger>
            <TabsTrigger value="custom">Custom Style</TabsTrigger>
          </TabsList>

          <TabsContent value="presets" className="space-y-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(presetStyles).map(([key, preset]) => (
                <Card 
                  key={key} 
                  className={`cursor-pointer transition-all ${
                    style === key ? 'ring-2 ring-primary' : 'hover:shadow-md'
                  }`}
                  onClick={() => handlePresetSelect(key)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{preset.name}</h4>
                      {style === key && <Badge>Selected</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{preset.description}</p>
                    
                    {/* Style Preview */}
                    <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-4 text-center relative overflow-hidden">
                      <div 
                        className={`text-sm ${getPreviewClass(key)}`}
                        style={{ textAlign: 'center' }}
                      >
                        Sample subtitle text
                      </div>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mt-2">{preset.preview}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="custom" className="space-y-6 mt-4">
            {/* Font Settings */}
            <div className="space-y-4 border rounded-lg p-4">
              <h4 className="font-medium flex items-center gap-2">
                <Type className="w-4 h-4" />
                Typography
              </h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Font Family</Label>
                  <Select 
                    value={currentCustomStyle.font} 
                    onValueChange={(font) => updateCustomStyle({ font })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {fontOptions.map(font => (
                        <SelectItem key={font} value={font}>{font}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label>Font Size</Label>
                  <Slider
                    value={[currentCustomStyle.fontSize]}
                    onValueChange={(value) => updateCustomStyle({ fontSize: value[0] })}
                    min={12}
                    max={48}
                    className="mt-2"
                  />
                  <span className="text-xs text-muted-foreground">{currentCustomStyle.fontSize}px</span>
                </div>
              </div>
            </div>

            {/* Color Settings */}
            <div className="space-y-4 border rounded-lg p-4">
              <h4 className="font-medium flex items-center gap-2">
                <Palette className="w-4 h-4" />
                Colors
              </h4>
              
              <div className="space-y-4">
                <div>
                  <Label>Text Color</Label>
                  <div className="flex items-center gap-2 mt-2">
                    <Input
                      type="color"
                      value={currentCustomStyle.color}
                      onChange={(e) => updateCustomStyle({ color: e.target.value })}
                      className="w-12 h-8 p-1 border rounded"
                    />
                    <Input
                      value={currentCustomStyle.color}
                      onChange={(e) => updateCustomStyle({ color: e.target.value })}
                      placeholder="#FFFFFF"
                      className="flex-1"
                    />
                  </div>
                  <div className="flex gap-1 mt-2">
                    {colorPresets.map(color => (
                      <button
                        key={color.name}
                        className="w-6 h-6 rounded border-2 border-gray-300"
                        style={{ backgroundColor: color.value }}
                        onClick={() => updateCustomStyle({ color: color.value })}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Background Color</Label>
                  <div className="flex items-center gap-2 mt-2">
                    <Input
                      value={currentCustomStyle.backgroundColor}
                      onChange={(e) => updateCustomStyle({ backgroundColor: e.target.value })}
                      placeholder="rgba(0,0,0,0.5)"
                      className="flex-1"
                    />
                  </div>
                </div>

                <div>
                  <Label>Border Color</Label>
                  <div className="flex items-center gap-2 mt-2">
                    <Input
                      type="color"
                      value={currentCustomStyle.borderColor}
                      onChange={(e) => updateCustomStyle({ borderColor: e.target.value })}
                      className="w-12 h-8 p-1 border rounded"
                    />
                    <Input
                      value={currentCustomStyle.borderColor}
                      onChange={(e) => updateCustomStyle({ borderColor: e.target.value })}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Position & Animation */}
            <div className="space-y-4 border rounded-lg p-4">
              <h4 className="font-medium flex items-center gap-2">
                <MousePointer className="w-4 h-4" />
                Position & Animation
              </h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Position</Label>
                  <Select 
                    value={currentCustomStyle.position} 
                    onValueChange={(position: any) => updateCustomStyle({ position })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bottom">Bottom</SelectItem>
                      <SelectItem value="center">Center</SelectItem>
                      <SelectItem value="top">Top</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label>Alignment</Label>
                  <Select 
                    value={currentCustomStyle.alignment} 
                    onValueChange={(alignment: any) => updateCustomStyle({ alignment })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="left">Left</SelectItem>
                      <SelectItem value="center">Center</SelectItem>
                      <SelectItem value="right">Right</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Animation</Label>
                  <Select 
                    value={currentCustomStyle.animation} 
                    onValueChange={(animation: any) => updateCustomStyle({ animation })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="fade">Fade In</SelectItem>
                      <SelectItem value="slide">Slide Up</SelectItem>
                      <SelectItem value="typewriter">Typewriter</SelectItem>
                      <SelectItem value="karaoke">Karaoke</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label>Timing</Label>
                  <Select 
                    value={currentCustomStyle.timing} 
                    onValueChange={(timing: any) => updateCustomStyle({ timing })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="word">Word by Word</SelectItem>
                      <SelectItem value="sentence">Full Sentence</SelectItem>
                      <SelectItem value="syllable">Syllable by Syllable</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Live Preview */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  Live Preview
                </h4>
                <Button 
                  size="sm" 
                  onClick={() => setActiveTab('presets')}
                  variant="outline"
                >
                  Use as Preset
                </Button>
              </div>
              
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-center relative overflow-hidden">
                <div 
                  style={{
                    fontFamily: currentCustomStyle.font,
                    fontSize: `${currentCustomStyle.fontSize}px`,
                    color: currentCustomStyle.color,
                    backgroundColor: currentCustomStyle.backgroundColor,
                    border: `${currentCustomStyle.borderWidth}px solid ${currentCustomStyle.borderColor}`,
                    textShadow: `${currentCustomStyle.shadowOffset.x}px ${currentCustomStyle.shadowOffset.y}px 4px ${currentCustomStyle.shadowColor}`,
                    textAlign: currentCustomStyle.alignment as any,
                    display: 'inline-block',
                    padding: '8px 16px',
                    borderRadius: '4px'
                  }}
                >
                  यह एक नमूना उपशीर्षक है
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function getPreviewClass(style: string): string {
  switch (style) {
    case 'minimal':
      return 'text-white font-normal'
    case 'karaoke':
      return 'text-yellow-300 font-semibold'
    case 'bold-outline':
      return 'text-white font-bold'
    case 'drop-shadow':
      return 'text-white font-medium'
    default:
      return 'text-white'
  }
}