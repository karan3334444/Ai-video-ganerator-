import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import type { TeamMember, VideoProject, ProjectComment } from '../../types/video'
import { Users, UserPlus, Settings, MessageCircle, Bell, Crown, Edit3, Eye, CheckCircle, Clock, AlertCircle } from 'lucide-react'

const mockTeamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex@company.com',
    role: 'owner',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40',
    lastActive: new Date(),
    permissions: ['edit', 'review', 'publish', 'manage']
  },
  {
    id: '2',
    name: 'Sarah Chen',
    email: 'sarah@company.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40',
    lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000),
    permissions: ['edit', 'review', 'publish']
  },
  {
    id: '3',
    name: 'Mike Rodriguez',
    email: 'mike@company.com',
    role: 'editor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40',
    lastActive: new Date(Date.now() - 24 * 60 * 60 * 1000),
    permissions: ['edit', 'review']
  }
]

const mockProjects: VideoProject[] = [
  {
    id: '1',
    name: 'Q4 Marketing Campaign',
    description: 'Video series for holiday marketing campaign',
    videos: [],
    team: mockTeamMembers,
    createdBy: '1',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'in-review',
    comments: []
  },
  {
    id: '2',
    name: 'Educational Content Series',
    description: 'Monthly educational video series',
    videos: [],
    team: mockTeamMembers.slice(0, 2),
    createdBy: '1',
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(),
    status: 'approved',
    comments: []
  }
]

export function TeamWorkspace() {
  const [activeProject, setActiveProject] = useState<VideoProject | null>(mockProjects[0])
  const [inviteEmail, setInviteEmail] = useState('')
  const [newComment, setNewComment] = useState('')

  const handleInviteMember = () => {
    if (inviteEmail) {
      // Handle invitation logic
      setInviteEmail('')
    }
  }

  const handleAddComment = () => {
    if (newComment && activeProject) {
      // Handle adding comment logic
      setNewComment('')
    }
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'owner':
        return <Crown className="w-4 h-4 text-yellow-500" />
      case 'admin':
        return <Settings className="w-4 h-4 text-blue-500" />
      case 'editor':
        return <Edit3 className="w-4 h-4 text-green-500" />
      case 'reviewer':
        return <Eye className="w-4 h-4 text-purple-500" />
      default:
        return <Users className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'in-review':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'draft':
        return <Edit3 className="w-4 h-4 text-blue-500" />
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-500">Approved</Badge>
      case 'in-review':
        return <Badge variant="secondary">In Review</Badge>
      case 'draft':
        return <Badge variant="outline">Draft</Badge>
      case 'published':
        return <Badge variant="default">Published</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const formatLastActive = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    
    if (hours < 1) return 'Active now'
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Team Workspace</h2>
          <p className="text-muted-foreground">Collaborate with your team on video projects</p>
        </div>
        <Button className="gap-2">
          <UserPlus className="w-4 h-4" />
          Invite Team Member
        </Button>
      </div>

      <Tabs defaultValue="projects" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="team">Team Members</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Projects List */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle>Projects</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {mockProjects.map(project => (
                    <div
                      key={project.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-all ${
                        activeProject?.id === project.id ? 'ring-2 ring-primary' : 'hover:shadow-md'
                      }`}
                      onClick={() => setActiveProject(project)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium">{project.name}</h4>
                        {getStatusBadge(project.status)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{project.description}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{project.team.length} members</span>
                        <span>Updated {formatLastActive(project.updatedAt)}</span>
                      </div>
                    </div>
                  ))}
                  
                  <Button variant="outline" className="w-full gap-2">
                    <UserPlus className="w-4 h-4" />
                    New Project
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Project Details */}
            <div className="lg:col-span-2">
              {activeProject ? (
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>{activeProject.name}</span>
                        {getStatusIcon(activeProject.status)}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">{activeProject.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium">Created</Label>
                          <p className="text-sm text-muted-foreground">
                            {activeProject.createdAt.toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Last Updated</Label>
                          <p className="text-sm text-muted-foreground">
                            {formatLastActive(activeProject.updatedAt)}
                          </p>
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium mb-2 block">Team Members</Label>
                        <div className="flex items-center gap-2">
                          {activeProject.team.map(member => (
                            <div key={member.id} className="flex items-center gap-2">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={member.avatar} />
                                <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div className="flex items-center gap-1">
                                {getRoleIcon(member.role)}
                                <span className="text-sm">{member.name}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm">Edit Project</Button>
                        <Button size="sm" variant="outline">Share</Button>
                        <Button size="sm" variant="outline">Export</Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Comments Section */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4" />
                        Comments & Feedback
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {/* Mock comments */}
                        <div className="flex gap-3 p-3 bg-muted rounded-lg">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={mockTeamMembers[1].avatar} />
                            <AvatarFallback>SC</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">{mockTeamMembers[1].name}</span>
                              <span className="text-xs text-muted-foreground">2 hours ago</span>
                            </div>
                            <p className="text-sm">The latest batch looks great! Just need to adjust the color grading on video #3.</p>
                          </div>
                        </div>

                        <div className="flex gap-3 p-3 bg-muted rounded-lg">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={mockTeamMembers[2].avatar} />
                            <AvatarFallback>MR</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-medium text-sm">{mockTeamMembers[2].name}</span>
                              <span className="text-xs text-muted-foreground">1 day ago</span>
                            </div>
                            <p className="text-sm">Ready for review. All videos have been processed and uploaded to the staging area.</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Textarea
                          placeholder="Add a comment..."
                          value={newComment}
                          onChange={e => setNewComment(e.target.value)}
                          className="flex-1"
                          rows={2}
                        />
                        <Button onClick={handleAddComment}>Send</Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Users className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Select a Project</h3>
                    <p className="text-muted-foreground">Choose a project from the list to view details and collaborate</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          {/* Invite Member */}
          <Card>
            <CardHeader>
              <CardTitle>Invite Team Member</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Enter email address"
                  value={inviteEmail}
                  onChange={e => setInviteEmail(e.target.value)}
                  className="flex-1"
                />
                <Select defaultValue="editor">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="viewer">Viewer</SelectItem>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="reviewer">Reviewer</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleInviteMember}>Invite</Button>
              </div>
            </CardContent>
          </Card>

          {/* Team Members List */}
          <Card>
            <CardHeader>
              <CardTitle>Team Members ({mockTeamMembers.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockTeamMembers.map(member => (
                  <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{member.name}</span>
                          {getRoleIcon(member.role)}
                          <Badge variant="outline" className="text-xs capitalize">{member.role}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                        <p className="text-xs text-muted-foreground">Last active: {formatLastActive(member.lastActive)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="text-right text-xs text-muted-foreground">
                        <div>Permissions:</div>
                        <div>{member.permissions.join(', ')}</div>
                      </div>
                      <Button size="sm" variant="outline">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-4 h-4" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { user: 'Sarah Chen', action: 'completed review of', target: 'Marketing Video #3', time: '2 hours ago' },
                  { user: 'Mike Rodriguez', action: 'uploaded new version of', target: 'Educational Series Intro', time: '4 hours ago' },
                  { user: 'Alex Johnson', action: 'approved', target: 'Q4 Campaign Batch', time: '6 hours ago' },
                  { user: 'Sarah Chen', action: 'added comment to', target: 'Horror Story Project', time: '1 day ago' },
                  { user: 'Mike Rodriguez', action: 'started batch processing for', target: 'Educational Content Series', time: '2 days ago' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 border-l-2 border-blue-500 bg-muted/50 rounded-r-lg">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>{activity.user.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span>
                        {' '}{activity.action}{' '}
                        <span className="font-medium">{activity.target}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Workspace Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Require approval for publishing</Label>
                    <p className="text-sm text-muted-foreground">All videos must be approved before publishing</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email notifications</Label>
                    <p className="text-sm text-muted-foreground">Send email updates for project activity</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Real-time collaboration</Label>
                    <p className="text-sm text-muted-foreground">Enable real-time editing and comments</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Version history</Label>
                    <p className="text-sm text-muted-foreground">Keep track of all video versions</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t">
                <h4 className="font-medium">Default Permissions</h4>
                
                <div>
                  <Label>New members default role</Label>
                  <Select defaultValue="editor">
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="viewer">Viewer</SelectItem>
                      <SelectItem value="editor">Editor</SelectItem>
                      <SelectItem value="reviewer">Reviewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-2 pt-6 border-t">
                <Button>Save Settings</Button>
                <Button variant="outline">Reset to Defaults</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}