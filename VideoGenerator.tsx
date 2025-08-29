import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { VideoConfigForm } from './video-config/VideoConfigForm'
import { VideoProcessor } from './video-processor/VideoProcessor'
import { VideoResults } from './video-results/VideoResults'
import { TemplateSelector } from './templates/TemplateSelector'
import { BatchProcessor } from './batch/BatchProcessor'
import { AnalyticsDashboard } from './analytics/AnalyticsDashboard'
import { TeamWorkspace } from './collaboration/TeamWorkspace'
import { Video, Settings, Download, Sparkles, Layers, BarChart3, Users, Grid } from 'lucide-react'
import type { VideoConfig, VideoTemplate, BatchJob } from '../types/video'

export function VideoGenerator() {
  const [currentStep, setCurrentStep] = useState<'templates' | 'config' | 'processing' | 'results' | 'batch' | 'analytics' | 'workspace'>('templates')
  const [videoConfig, setVideoConfig] = useState<VideoConfig | null>(null)
  const [generatedVideo, setGeneratedVideo] = useState<any>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<VideoTemplate | null>(null)
  const [batchJobs, setBatchJobs] = useState<BatchJob[]>([])

  const handleTemplateSelect = (template: VideoTemplate | null) => {
    setSelectedTemplate(template)
    setCurrentStep('config')
  }

  const handleConfigSubmit = (config: VideoConfig) => {
    setVideoConfig(config)
    setCurrentStep('processing')
  }

  const handleVideoComplete = (video: any) => {
    setGeneratedVideo(video)
    setCurrentStep('results')
  }

  const handleStartNew = () => {
    setCurrentStep('templates')
    setVideoConfig(null)
    setGeneratedVideo(null)
    setSelectedTemplate(null)
  }

  const handleSkipTemplates = () => {
    setCurrentStep('config')
  }

  const handleBatchComplete = (job: BatchJob) => {
    setBatchJobs(prev => [...prev, job])
    setCurrentStep('analytics')
  }

  const getActiveTabCount = () => {
    let count = 4 // templates, config, processing, results
    if (batchJobs.length > 0) count++
    return count
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-7xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Professional AI Video Generator</h1>
        <p className="text-muted-foreground text-lg">
          Create stunning videos with AI-powered scripts, advanced filters, batch processing, and team collaboration
        </p>
      </div>

      <Tabs value={currentStep} className="w-full">
        <TabsList className={`grid w-full ${getActiveTabCount() > 4 ? 'grid-cols-7' : 'grid-cols-4'} mb-8`}>
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="config" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Configure
          </TabsTrigger>
          <TabsTrigger value="processing" className="flex items-center gap-2" disabled={!videoConfig}>
            <Video className="w-4 h-4" />
            Generate
          </TabsTrigger>
          <TabsTrigger value="results" className="flex items-center gap-2" disabled={!generatedVideo}>
            <Download className="w-4 h-4" />
            Results
          </TabsTrigger>
          <TabsTrigger value="batch" className="flex items-center gap-2">
            <Layers className="w-4 h-4" />
            Batch
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="workspace" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Workspace
          </TabsTrigger>
        </TabsList>

        <TabsContent value="templates">
          <TemplateSelector onSelect={handleTemplateSelect} onSkip={handleSkipTemplates} />
        </TabsContent>

        <TabsContent value="config">
          <VideoConfigForm 
            onSubmit={handleConfigSubmit} 
            selectedTemplate={selectedTemplate} 
            onBack={() => setCurrentStep('templates')} 
          />
        </TabsContent>

        <TabsContent value="processing">
          {videoConfig && (
            <VideoProcessor config={videoConfig} onComplete={handleVideoComplete} />
          )}
        </TabsContent>

        <TabsContent value="results">
          {generatedVideo && (
            <VideoResults 
              video={generatedVideo} 
              config={videoConfig!} 
              onStartNew={handleStartNew} 
            />
          )}
        </TabsContent>

        <TabsContent value="batch">
          <BatchProcessor 
            onJobComplete={handleBatchComplete}
            existingJobs={batchJobs}
          />
        </TabsContent>

        <TabsContent value="analytics">
          <AnalyticsDashboard 
            videos={generatedVideo ? [generatedVideo] : []}
            batchJobs={batchJobs}
          />
        </TabsContent>

        <TabsContent value="workspace">
          <TeamWorkspace />
        </TabsContent>
      </Tabs>
    </div>
  )
}