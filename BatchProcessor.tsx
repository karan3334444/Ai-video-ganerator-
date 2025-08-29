import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { BatchJob, BatchProcessingConfig } from '../../types/video'
import { Layers, Plus, Trash2, Play, Pause, Download, Upload, FileText, Settings, BarChart3 } from 'lucide-react'

interface Props {
  onJobComplete: (job: BatchJob) => void
  existingJobs: BatchJob[]
}

export function BatchProcessor({ onJobComplete, existingJobs }: Props) {
  const [batchConfig, setBatchConfig] = useState<BatchProcessingConfig>({
    enabled: true,
    topics: [''],
    outputNaming: 'topic-based',
    processingMode: 'parallel',
    maxConcurrent: 3,
    autoPublish: false,
    platformDistribution: {
      youtube: true,
      tiktok: false,
      instagram: false
    }
  })
  
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentJob, setCurrentJob] = useState<BatchJob | null>(null)

  const updateConfig = (updates: Partial<BatchProcessingConfig>) => {
    setBatchConfig(prev => ({ ...prev, ...updates }))
  }

  const addTopic = () => {
    updateConfig({ topics: [...batchConfig.topics, ''] })
  }

  const removeTopic = (index: number) => {
    const newTopics = batchConfig.topics.filter((_, i) => i !== index)
    updateConfig({ topics: newTopics })
  }

  const updateTopic = (index: number, value: string) => {
    const newTopics = [...batchConfig.topics]
    newTopics[index] = value
    updateConfig({ topics: newTopics })
  }

  const startBatchProcessing = async () => {
    setIsProcessing(true)
    
    const job: BatchJob = {
      id: `batch_${Date.now()}`,
      name: `Batch Job ${new Date().toLocaleDateString()}`,
      topics: batchConfig.topics.filter(t => t.trim()),
      status: 'processing',
      progress: 0,
      completed: 0,
      total: batchConfig.topics.filter(t => t.trim()).length,
      videos: [],
      createdAt: new Date(),
      config: {} as any // Would be filled with actual video config
    }
    
    setCurrentJob(job)

    // Simulate batch processing
    for (let i = 0; i < job.total; i++) {
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      job.completed = i + 1
      job.progress = (job.completed / job.total) * 100
      
      // Add mock video
      job.videos.push({
        id: `video_${i}`,
        url: `https://example.com/video_${i}.mp4`,
        duration: 300,
        size: 50000000,
        format: 'mp4'
      })
      
      setCurrentJob({ ...job })
    }
    
    job.status = 'completed'
    job.completedAt = new Date()
    
    setIsProcessing(false)
    onJobComplete(job)
  }

  const importTopicsFromFile = () => {
    // Simulate file import
    const sampleTopics = [
      'The History of Ancient Rome',
      'Modern Web Development Trends',
      'Climate Change Solutions',
      'Artificial Intelligence Ethics',
      'Space Exploration Achievements'
    ]
    updateConfig({ topics: sampleTopics })
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold mb-2">Batch Video Processing</h2>
        <p className="text-muted-foreground">Generate multiple videos automatically from a list of topics</p>
      </div>

      <Tabs defaultValue="setup" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="setup">Setup Batch</TabsTrigger>
          <TabsTrigger value="processing">Processing</TabsTrigger>
          <TabsTrigger value="history">Job History</TabsTrigger>
        </TabsList>

        <TabsContent value="setup" className="space-y-6">
          {/* Topics Input */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Video Topics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Topics List</Label>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={importTopicsFromFile} className="gap-2">
                    <Upload className="w-4 h-4" />
                    Import from File
                  </Button>
                  <Button size="sm" onClick={addTopic} className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Topic
                  </Button>
                </div>
              </div>

              <div className="space-y-3 max-h-80 overflow-y-auto">
                {batchConfig.topics.map((topic, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground w-8">{index + 1}.</span>
                    <Input
                      placeholder="Enter video topic..."
                      value={topic}
                      onChange={e => updateTopic(index, e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeTopic(index)}
                      disabled={batchConfig.topics.length === 1}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="text-sm text-muted-foreground">
                Total topics: {batchConfig.topics.filter(t => t.trim()).length}
              </div>
            </CardContent>
          </Card>

          {/* Processing Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Processing Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Processing Mode</Label>
                  <Select
                    value={batchConfig.processingMode}
                    onValueChange={(value: any) => updateConfig({ processingMode: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="parallel">Parallel (Faster)</SelectItem>
                      <SelectItem value="sequential">Sequential (Safer)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Max Concurrent Jobs</Label>
                  <Select
                    value={batchConfig.maxConcurrent.toString()}
                    onValueChange={(value) => updateConfig({ maxConcurrent: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 (Sequential)</SelectItem>
                      <SelectItem value="2">2 Jobs</SelectItem>
                      <SelectItem value="3">3 Jobs</SelectItem>
                      <SelectItem value="5">5 Jobs</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Output Naming</Label>
                <Select
                  value={batchConfig.outputNaming}
                  onValueChange={(value: any) => updateConfig({ outputNaming: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="topic-based">Based on Topic</SelectItem>
                    <SelectItem value="sequential">Sequential Numbers</SelectItem>
                    <SelectItem value="custom">Custom Pattern</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {batchConfig.outputNaming === 'custom' && (
                <div>
                  <Label>Custom Naming Pattern</Label>
                  <Input
                    placeholder="e.g., Video_{index}_{topic}_{date}"
                    value={batchConfig.customNamingPattern || ''}
                    onChange={e => updateConfig({ customNamingPattern: e.target.value })}
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-publish after completion</Label>
                  <p className="text-sm text-muted-foreground">Automatically publish to selected platforms</p>
                </div>
                <Switch
                  checked={batchConfig.autoPublish}
                  onCheckedChange={autoPublish => updateConfig({ autoPublish })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Platform Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Platform Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                {Object.entries(batchConfig.platformDistribution).map(([platform, enabled]) => (
                  <div key={platform} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <Label className="capitalize">{platform}</Label>
                    </div>
                    <Switch
                      checked={enabled}
                      onCheckedChange={checked => updateConfig({
                        platformDistribution: { ...batchConfig.platformDistribution, [platform]: checked }
                      })}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Start Processing */}
          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={startBatchProcessing}
              disabled={!batchConfig.topics.some(t => t.trim()) || isProcessing}
              className="gap-2"
            >
              <Play className="w-4 h-4" />
              Start Batch Processing ({batchConfig.topics.filter(t => t.trim()).length} videos)
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="processing" className="space-y-6">
          {!currentJob && !isProcessing ? (
            <div className="text-center py-12">
              <Layers className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Active Batch Job</h3>
              <p className="text-muted-foreground">Set up a batch job in the Setup tab to get started</p>
            </div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Batch Processing Progress</span>
                  {isProcessing && (
                    <Badge variant="default" className="gap-2">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      Processing
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {currentJob && (
                  <>
                    {/* Overall Progress */}
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Overall Progress</span>
                        <span>{Math.round(currentJob.progress)}% ({currentJob.completed}/{currentJob.total})</span>
                      </div>
                      <Progress value={currentJob.progress} className="h-3" />
                    </div>

                    {/* Current Processing */}
                    <div className="space-y-3">
                      <h4 className="font-medium">Processing Status</h4>
                      {currentJob.topics.map((topic, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <span className="text-sm text-muted-foreground w-6">{index + 1}.</span>
                            <span className="flex-1">{topic}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {index < currentJob.completed ? (
                              <Badge variant="default">Completed</Badge>
                            ) : index === currentJob.completed ? (
                              <Badge variant="secondary">Processing...</Badge>
                            ) : (
                              <Badge variant="outline">Pending</Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Completed Videos */}
                    {currentJob.videos.length > 0 && (
                      <div>
                        <h4 className="font-medium mb-3">Completed Videos</h4>
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                          {currentJob.videos.map((video, index) => (
                            <div key={video.id} className="flex items-center justify-between p-2 bg-muted rounded">
                              <span className="text-sm">{currentJob.topics[index]}</span>
                              <Button size="sm" variant="outline" className="gap-2">
                                <Download className="w-3 h-3" />
                                Download
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Batch Job History</h3>
            <Button variant="outline" className="gap-2">
              <BarChart3 className="w-4 h-4" />
              View Analytics
            </Button>
          </div>

          {existingJobs.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Batch Jobs Yet</h3>
              <p className="text-muted-foreground">Your completed batch jobs will appear here</p>
            </div>
          ) : (
            <div className="space-y-4">
              {existingJobs.map(job => (
                <Card key={job.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{job.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {job.createdAt.toLocaleDateString()} • {job.total} videos
                        </p>
                      </div>
                      <Badge variant={job.status === 'completed' ? 'default' : 'secondary'}>
                        {job.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        {job.completed}/{job.total} completed
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">View Details</Button>
                        <Button size="sm" variant="outline" className="gap-2">
                          <Download className="w-3 h-3" />
                          Download All
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}