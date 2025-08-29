import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import type { YouTubeSettings } from '../../types/video'
import { Youtube, Key, Link, AlertCircle, CheckCircle, Calendar } from 'lucide-react'

interface Props {
  settings: YouTubeSettings
  onChange: (settings: YouTubeSettings) => void
}

const categories = [
  { id: '1', name: 'Film & Animation' },
  { id: '2', name: 'Autos & Vehicles' },
  { id: '10', name: 'Music' },
  { id: '15', name: 'Pets & Animals' },
  { id: '17', name: 'Sports' },
  { id: '19', name: 'Travel & Events' },
  { id: '20', name: 'Gaming' },
  { id: '22', name: 'People & Blogs' },
  { id: '23', name: 'Comedy' },
  { id: '24', name: 'Entertainment' },
  { id: '25', name: 'News & Politics' },
  { id: '26', name: 'Howto & Style' },
  { id: '27', name: 'Education' },
  { id: '28', name: 'Science & Technology' }
]

export function YouTubeIntegration({ settings, onChange }: Props) {
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [scheduledDate, setScheduledDate] = useState('')
  const [scheduledTime, setScheduledTime] = useState('')

  const updateSettings = (updates: Partial<YouTubeSettings>) => {
    onChange({ ...settings, ...updates })
  }

  const handleConnect = async () => {
    setIsConnecting(true)
    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsConnected(true)
    setIsConnecting(false)
    updateSettings({ channelId: 'UCexample123' })
  }

  const handleDisconnect = () => {
    setIsConnected(false)
    updateSettings({ channelId: undefined })
  }

  const handleScheduleChange = () => {
    if (scheduledDate && scheduledTime) {
      const scheduledPublish = new Date(`${scheduledDate}T${scheduledTime}`)
      updateSettings({ scheduledPublish })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Youtube className="w-5 h-5 text-red-500" />
          YouTube Integration
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Enable/Disable */}
        <div className="flex items-center justify-between">
          <div>
            <Label>Auto-publish to YouTube</Label>
            <p className="text-sm text-muted-foreground">Automatically upload your video to YouTube</p>
          </div>
          <Switch 
            checked={settings.enabled} 
            onCheckedChange={(enabled) => updateSettings({ enabled })}
          />
        </div>

        {settings.enabled && (
          <>
            {/* Connection Status */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-medium flex items-center gap-2">
                  <Key className="w-4 h-4" />
                  Account Connection
                </h4>
                {isConnected ? (
                  <Badge className="bg-green-500">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Connected
                  </Badge>
                ) : (
                  <Badge variant="secondary">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    Not Connected
                  </Badge>
                )}
              </div>

              {!isConnected ? (
                <>
                  <Alert className="mb-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Connect your YouTube account to enable automatic video uploads. This requires OAuth authorization.
                    </AlertDescription>
                  </Alert>
                  <Button 
                    onClick={handleConnect}
                    disabled={isConnecting}
                    className="w-full gap-2"
                  >
                    <Youtube className="w-4 h-4" />
                    {isConnecting ? 'Connecting...' : 'Connect YouTube Account'}
                  </Button>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm">Connected to: <strong>Your Channel Name</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Channel ID: {settings.channelId}</span>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleDisconnect}>
                    Disconnect Account
                  </Button>
                </div>
              )}
            </div>

            {isConnected && (
              <>
                {/* Upload Settings */}
                <div className="space-y-4 border rounded-lg p-4">
                  <h4 className="font-medium">Upload Settings</h4>
                  
                  <div>
                    <Label htmlFor="youtube-title">Video Title</Label>
                    <Input
                      id="youtube-title"
                      placeholder="Auto-generate from topic (leave empty)"
                      value={settings.title || ''}
                      onChange={(e) => updateSettings({ title: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="youtube-description">Description</Label>
                    <Textarea
                      id="youtube-description"
                      placeholder="Video description (auto-generate if empty)"
                      value={settings.description || ''}
                      onChange={(e) => updateSettings({ description: e.target.value })}
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="youtube-tags">Tags (comma-separated)</Label>
                    <Input
                      id="youtube-tags"
                      placeholder="ai, video, storytelling, hindi"
                      value={settings.tags?.join(', ') || ''}
                      onChange={(e) => updateSettings({ 
                        tags: e.target.value.split(',').map(tag => tag.trim()).filter(Boolean)
                      })}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Category</Label>
                      <Select 
                        value={settings.category} 
                        onValueChange={(category) => updateSettings({ category })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(cat => (
                            <SelectItem key={cat.id} value={cat.id}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Privacy</Label>
                      <Select 
                        value={settings.privacy} 
                        onValueChange={(privacy: any) => updateSettings({ privacy })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="private">Private</SelectItem>
                          <SelectItem value="unlisted">Unlisted</SelectItem>
                          <SelectItem value="public">Public</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Advanced Settings */}
                <div className="space-y-4 border rounded-lg p-4">
                  <h4 className="font-medium">Advanced Settings</h4>

                  {/* Scheduled Publishing */}
                  <div className="space-y-3">
                    <Label className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Schedule Publication
                    </Label>
                    <div className="grid grid-cols-2 gap-2">
                      <Input
                        type="date"
                        value={scheduledDate}
                        onChange={(e) => {
                          setScheduledDate(e.target.value)
                          handleScheduleChange()
                        }}
                        min={new Date().toISOString().split('T')[0]}
                      />
                      <Input
                        type="time"
                        value={scheduledTime}
                        onChange={(e) => {
                          setScheduledTime(e.target.value)
                          handleScheduleChange()
                        }}
                      />
                    </div>
                    {settings.scheduledPublish && (
                      <p className="text-xs text-muted-foreground">
                        Scheduled for: {settings.scheduledPublish.toLocaleString()}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="youtube-playlist">Add to Playlist</Label>
                    <Select 
                      value={settings.playlist || ''} 
                      onValueChange={(playlist) => updateSettings({ playlist })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="No playlist" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">No playlist</SelectItem>
                        <SelectItem value="ai-videos">AI Generated Videos</SelectItem>
                        <SelectItem value="storytelling">Storytelling</SelectItem>
                        <SelectItem value="education">Educational Content</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="youtube-thumbnail">Custom Thumbnail URL</Label>
                    <Input
                      id="youtube-thumbnail"
                      placeholder="https://example.com/thumbnail.jpg (optional)"
                      value={settings.thumbnailUrl || ''}
                      onChange={(e) => updateSettings({ thumbnailUrl: e.target.value })}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enable Monetization</Label>
                      <p className="text-sm text-muted-foreground">Allow ads on this video (requires eligible channel)</p>
                    </div>
                    <Switch 
                      checked={settings.monetization} 
                      onCheckedChange={(monetization) => updateSettings({ monetization })}
                    />
                  </div>
                </div>

                {/* Upload Preview */}
                <div className="bg-muted rounded-lg p-4">
                  <h5 className="font-medium mb-2">Upload Preview</h5>
                  <div className="space-y-1 text-sm">
                    <p><strong>Title:</strong> {settings.title || '[Auto-generated from topic]'}</p>
                    <p><strong>Privacy:</strong> {settings.privacy}</p>
                    <p><strong>Category:</strong> {categories.find(c => c.id === settings.category)?.name || 'Not selected'}</p>
                    {settings.tags && settings.tags.length > 0 && (
                      <p><strong>Tags:</strong> {settings.tags.join(', ')}</p>
                    )}
                    {settings.scheduledPublish && (
                      <p><strong>Scheduled:</strong> {settings.scheduledPublish.toLocaleString()}</p>
                    )}
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}