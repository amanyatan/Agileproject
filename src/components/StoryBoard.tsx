'use client'

import { useState } from 'react'
import { UserStory, UserRole } from '@/types'
import { createStory, deleteStory, updateStoryStatus } from '@/app/project/actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { toast } from 'sonner'
import { Plus, Trash2, LayoutList, CheckCircle2, CircleDashed, Timer } from 'lucide-react'
import { TaskList } from './TaskList'
import { motion, AnimatePresence } from 'framer-motion'

interface StoryBoardProps {
  projectId: string
  initialStories: UserStory[]
  userRole?: UserRole
}

export function StoryBoard({ projectId, initialStories, userRole }: StoryBoardProps) {
  const [stories, setStories] = useState(initialStories)
  const [loading, setLoading] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newStory, setNewStory] = useState({ title: '', description: '' })

  const handleCreateStory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newStory.title) return
    setLoading(true)

    try {
      const story = await createStory(projectId, newStory.title, newStory.description)
      setStories([...stories, story])
      setNewStory({ title: '', description: '' })
      setIsDialogOpen(false)
      toast.success('User Story added')
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteStory = async (id: string) => {
    if (!confirm('Are you sure? All tasks in this story will be lost.')) return

    try {
      await deleteStory(id, projectId)
      setStories(stories.filter(s => s.id !== id))
      toast.success('Story deleted')
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const handleStatusUpdate = async (id: string, status: any) => {
    try {
      await updateStoryStatus(id, projectId, status)
      setStories(stories.map(s => s.id === id ? { ...s, status } : s))
      toast.success(`Story moved to ${status}`)
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const filteredStories = (status: string) => stories.filter(s => s.status === status)

  const StatusSection = ({ status, title, icon: Icon, color }: any) => (
    <div className="flex-1 min-w-[320px] space-y-6">
      <div className={`flex items-center justify-between p-4 rounded-xl border border-border/40 bg-card/40 backdrop-blur-md shadow-sm border-l-4 ${color}`}>
        <div className="flex items-center gap-2.5 font-bold text-xs uppercase tracking-widest">
          <Icon size={18} className={color.replace('border-l-', 'text-')} />
          {title}
          <span className="ml-2 bg-primary/10 text-primary px-2.5 py-0.5 rounded-full text-[10px]">
            {filteredStories(status).length}
          </span>
        </div>
      </div>

      <div className="space-y-6 min-h-[600px] p-2 rounded-2xl bg-muted/5 border border-border/10">
        <AnimatePresence mode="popLayout">
          {filteredStories(status).map((story) => (
            <motion.div
              key={story.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="shadow-lg hover:shadow-2xl transition-all duration-300 border-border/40 bg-card/80 backdrop-blur-md glass-card overflow-hidden group">
                <CardHeader className="p-5 pb-3 flex flex-row items-start justify-between space-y-0 gap-4">
                  <div className="space-y-1.5 flex-1">
                    <CardTitle className="text-base font-bold leading-snug tracking-tight group-hover:text-primary transition-colors">
                        {story.title}
                    </CardTitle>
                    <CardDescription className="text-xs text-muted-foreground/80 line-clamp-2 leading-relaxed">
                        {story.description || 'No detailed criteria provided.'}
                    </CardDescription>
                  </div>
                  {userRole === 'leader' && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-muted-foreground/40 hover:text-destructive hover:bg-destructive/10 transition-colors -mr-2 -mt-1"
                      onClick={() => handleDeleteStory(story.id)}
                    >
                      <Trash2 size={15} />
                    </Button>
                  )}
                </CardHeader>
                <CardContent className="p-5 pt-0">
                  <div className="mt-2 p-3 rounded-xl bg-background/40 border border-border/20">
                    <TaskList storyId={story.id} projectId={projectId} userRole={userRole} />
                  </div>
                  
                  <div className="mt-5 pt-4 border-t border-border/10 flex justify-between gap-3">
                    {status !== 'todo' && (
                        <Button 
                            variant="secondary" 
                            size="sm" 
                            className="text-[10px] h-8 px-3 font-bold uppercase tracking-wider interactive-element"
                            onClick={() => handleStatusUpdate(story.id, status === 'done' ? 'in-progress' : 'todo')}
                        >
                            Back
                        </Button>
                    )}
                    {status !== 'done' && (
                        <Button 
                            variant="primary" 
                            size="sm" 
                            className="text-[10px] h-8 px-4 font-bold uppercase tracking-wider ml-auto interactive-element"
                            onClick={() => handleStatusUpdate(story.id, status === 'todo' ? 'in-progress' : 'done')}
                        >
                            {status === 'todo' ? 'Engage' : 'Complete'}
                        </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3">
            <LayoutList className="text-primary" size={28} />
            Sprint Workflow
          </h2>
          <p className="text-muted-foreground text-sm">Visualize progress across stories and nested tasks.</p>
        </div>
        
        {userRole === 'leader' && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button size="lg" className="h-11 px-6 font-bold interactive-element">
                <Plus className="mr-2 h-5 w-5" />
                Add Story
              </Button>
            } />

            <DialogContent className="sm:max-w-[500px] bg-card border-border shadow-2xl glass-card">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">New User Story</DialogTitle>
                <DialogDescription className="text-muted-foreground">Define user requirements and acceptance criteria.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateStory}>
                <div className="space-y-6 py-6">
                  <div className="space-y-2">
                    <Label htmlFor="s-title" className="ml-1 text-sm font-medium">Story Title</Label>
                    <Input 
                      id="s-title" 
                      placeholder="As a user, I want to..." 
                      value={newStory.title}
                      onChange={e => setNewStory({...newStory, title: e.target.value})}
                      required
                      className="bg-background/50 border-border/50 h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="s-desc" className="ml-1 text-sm font-medium">Acceptance Criteria</Label>
                    <textarea 
                      id="s-desc" 
                      className="min-h-[120px] w-full rounded-xl border border-border/50 bg-background/50 px-4 py-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/50 transition-all"
                      placeholder="What defines success for this story?"
                      value={newStory.description}
                      onChange={e => setNewStory({...newStory, description: e.target.value})}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full h-11 text-base font-semibold interactive-element" disabled={loading}>
                    {loading ? 'Adding...' : 'Create Story'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8 overflow-x-auto pb-8 scrollbar-hide">
        <StatusSection 
          status="todo" 
          title="To Do" 
          icon={CircleDashed} 
          color="border-l-primary/30" 
        />
        <StatusSection 
          status="in-progress" 
          title="In Progress" 
          icon={Timer} 
          color="border-l-secondary" 
        />
        <StatusSection 
          status="done" 
          title="Completed" 
          icon={CheckCircle2} 
          color="border-l-emerald-500/50" 
        />
      </div>
    </div>
  )
}

