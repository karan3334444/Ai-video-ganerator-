import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { GeneratedVideo, BatchJob, VideoAnalytics } from '../../types/video'
import { BarChart3, TrendingUp, Eye, Heart, Share2, MessageCircle, Clock, Target, Download, RefreshCw, Calendar } from 'lucide-react'

interface Props {
  videos: GeneratedVideo[]
  batchJobs: BatchJob[]
}

// Mock analytics data
const mockAnalytics: VideoAnalytics = {
  views: 15420,
  likes: 892,
  shares: 156,
  comments: 234,
  watchTime: 8.5,
  retention: [100, 95, 88, 82, 75, 68, 61, 55, 48, 42],
  clickThrough: 12.4,
  engagement: 5.8,
  platforms: {
    youtube: { views: 12000, engagement: 6.2, performance: 'high' },
    tiktok: { views: 2500, engagement: 8.4, performance: 'high' },
    instagram: { views: 920, engagement: 4.1, performance: 'medium' }
  }
}

export function AnalyticsDashboard({ videos, batchJobs }: Props) {
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d')
  const [selectedPlatform, setSelectedPlatform] = useState('all')

  const timeRanges = [
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: 'all', label: 'All Time' }
  ]

  const platforms = [
    { value: 'all', label: 'All Platforms' },
    { value: 'youtube', label: 'YouTube' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'instagram', label: 'Instagram' },
    { value: 'twitter', label: 'Twitter' }
  ]

  const getPerformanceBadge = (performance: string) => {
    switch (performance) {
      case 'high':
        return <Badge className="bg-green-500">High Performance</Badge>
      case 'medium':
        return <Badge variant="secondary">Medium Performance</Badge>
      case 'low':
        return <Badge variant="outline">Low Performance</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Analytics Dashboard</h2>
          <p className="text-muted-foreground">Track performance across all your videos and platforms</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div>
              <label className="text-sm font-medium">Time Range</label>
              <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {timeRanges.map(range => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium">Platform</label>
              <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {platforms.map(platform => (
                    <SelectItem key={platform.value} value={platform.value}>
                      {platform.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="platforms">Platforms</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-4 h-4 text-blue-500" />
                  <span className="text-sm font-medium">Total Views</span>
                </div>
                <div className="text-2xl font-bold">{formatNumber(mockAnalytics.views)}</div>
                <div className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +12.5% vs last period
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span className="text-sm font-medium">Engagement</span>
                </div>
                <div className="text-2xl font-bold">{mockAnalytics.engagement}%</div>
                <div className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +2.1% vs last period
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-purple-500" />
                  <span className="text-sm font-medium">Avg Watch Time</span>
                </div>
                <div className="text-2xl font-bold">{mockAnalytics.watchTime}min</div>
                <div className="text-xs text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +0.8min vs last period
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Share2 className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium">Share Rate</span>
                </div>
                <div className="text-2xl font-bold">{((mockAnalytics.shares / mockAnalytics.views) * 100).toFixed(1)}%</div>
                <div className="text-xs text-red-600 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 rotate-180" />
                  -0.3% vs last period
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">Latest Video Published</p>
                    <p className="text-sm text-muted-foreground">2 hours ago</p>
                  </div>
                  <Badge variant="default">Live</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">Batch Job Completed</p>
                    <p className="text-sm text-muted-foreground">Yesterday</p>
                  </div>
                  <Badge variant="secondary">5 Videos</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">Analytics Updated</p>
                    <p className="text-sm text-muted-foreground">5 minutes ago</p>
                  </div>
                  <Badge variant="outline">Auto</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Content</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {videos.slice(0, 3).map((video, index) => (
                  <div key={video.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-lg">#{index + 1}</span>
                      <div>
                        <p className="font-medium">Video Title {index + 1}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatNumber(15000 - index * 2000)} views
                        </p>
                      </div>
                    </div>
                    {getPerformanceBadge('high')}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          {/* Retention Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Audience Retention</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span>Average retention: 68%</span>
                  <span>Drop-off point: 6:30</span>
                </div>
                
                {/* Simple retention visualization */}
                <div className="h-40 bg-muted rounded-lg flex items-end justify-between p-4">
                  {mockAnalytics.retention.map((percentage, index) => (
                    <div
                      key={index}
                      className="bg-primary rounded-t w-8"
                      style={{ height: `${percentage}%` }}
                      title={`${percentage}% at ${index}0%`}
                    />
                  ))}
                </div>
                
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0%</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span>100%</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  Click-Through Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">{mockAnalytics.clickThrough}%</div>
                <p className="text-sm text-muted-foreground">Above industry average (8.5%)</p>
                <div className="mt-4 h-2 bg-muted rounded-full">
                  <div 
                    className="h-2 bg-green-500 rounded-full" 
                    style={{ width: `${(mockAnalytics.clickThrough / 20) * 100}%` }}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Comments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">{formatNumber(mockAnalytics.comments)}</div>
                <p className="text-sm text-muted-foreground">+15% from last week</p>
                <div className="mt-4">
                  <Badge variant="secondary">Sentiment: Positive 85%</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="w-4 h-4" />
                  Shares
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">{formatNumber(mockAnalytics.shares)}</div>
                <p className="text-sm text-muted-foreground">Viral coefficient: 0.12</p>
                <div className="mt-4">
                  <Badge variant="default">Trending on 2 platforms</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="platforms" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(mockAnalytics.platforms).map(([platform, data]) => (
              <Card key={platform}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="capitalize">{platform}</span>
                    {getPerformanceBadge(data.performance)}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Views</span>
                      <span>{formatNumber(data.views)}</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full">
                      <div 
                        className="h-2 bg-blue-500 rounded-full" 
                        style={{ width: `${(data.views / mockAnalytics.views) * 100}%` }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Engagement Rate</span>
                      <span>{data.engagement}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full">
                      <div 
                        className="h-2 bg-green-500 rounded-full" 
                        style={{ width: `${(data.engagement / 10) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <Button variant="outline" size="sm" className="w-full">
                      View {platform} Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Platform Comparison */}
          <Card>
            <CardHeader>
              <CardTitle>Platform Performance Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(mockAnalytics.platforms).map(([platform, data]) => (
                  <div key={platform} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="font-medium capitalize w-20">{platform}</span>
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span>{formatNumber(data.views)} views</span>
                          <span>{data.engagement}% engagement</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full">
                          <div 
                            className="h-2 bg-primary rounded-full" 
                            style={{ width: `${(data.views / Math.max(...Object.values(mockAnalytics.platforms).map(p => p.views))) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    {getPerformanceBadge(data.performance)}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          {/* Growth Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Growth Trends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">+24%</div>
                  <div className="text-sm text-muted-foreground">Views Growth</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">+18%</div>
                  <div className="text-sm text-muted-foreground">Subscriber Growth</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">+31%</div>
                  <div className="text-sm text-muted-foreground">Engagement Growth</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">+12%</div>
                  <div className="text-sm text-muted-foreground">Revenue Growth</div>
                </div>
              </div>
              
              {/* Simple trend visualization */}
              <div className="h-40 bg-muted rounded-lg flex items-end justify-between p-4">
                {[40, 45, 42, 55, 60, 58, 65, 70, 68, 75, 80, 85].map((value, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-t from-blue-500 to-purple-500 rounded-t w-6"
                    style={{ height: `${value}%` }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Content Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Best Performing Content Types</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span>Mythology Stories</span>
                  <Badge variant="default">92% avg engagement</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span>Horror Content</span>
                  <Badge variant="secondary">78% avg engagement</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span>Educational Videos</span>
                  <Badge variant="outline">65% avg engagement</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Optimal Publishing Times</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span>6:00 PM - 8:00 PM</span>
                  <Badge variant="default">Peak Engagement</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span>12:00 PM - 2:00 PM</span>
                  <Badge variant="secondary">Good Reach</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                  <span>8:00 AM - 10:00 AM</span>
                  <Badge variant="outline">Moderate Activity</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}