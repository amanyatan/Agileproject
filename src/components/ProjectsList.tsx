'use client'

import { useState } from 'react'
import { Project, UserRole } from '@/types'
import { createProject, deleteProject } from '@/app/dashboard/actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { FolderPlus, Trash2, ArrowRight, FolderKanban } from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

// Add Textarea to components if not already there, but I'll use a standard textarea with shadcn classes for now
// or quickly create one. Actually shadcn add usually has it. I'll just use a styled textarea.

interface ProjectsListProps {
  initialProjects: Project[]
  userRole?: UserRole
}

export function ProjectsList({ initialProjects, userRole }: ProjectsListProps) {
  const [projects, setProjects] = useState(initialProjects)
  const [loading, setLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [newProject, setNewProject] = useState({ title: '', description: '' })

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newProject.title) return
    setLoading(true)

    try {
      const project = await createProject(newProject.title, newProject.description)
      setProjects([project, ...projects])
      setNewProject({ title: '', description: '' })
      setIsOpen(false)
      toast.success('Project created successfully')
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return

    try {
      await deleteProject(id)
      setProjects(projects.filter(p => p.id !== id))
      toast.success('Project deleted')
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground text-lg">Manage and track your team's development lifecycle.</p>
        </div>
        
        {userRole === 'leader' && (
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger render={
              <Button size="lg" className="h-11 px-6 font-semibold interactive-element">
                <FolderPlus className="mr-2 h-5 w-5" />
                Create Project
              </Button>
            } />

            <DialogContent className="sm:max-w-[425px] bg-card border-border shadow-2xl glass-card">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">New Project</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  Define the core goals and title for your next venture.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreate}>
                <div className="grid gap-6 py-6">
                  <div className="grid gap-2">
                    <Label htmlFor="title" className="ml-1 text-sm font-medium">Project Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g. Next-Gen Dashboard"
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      required
                      className="bg-background/50 border-border/50 h-11"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description" className="ml-1 text-sm font-medium">Description</Label>
                    <textarea
                      id="description"
                      placeholder="What is this project about?"
                      className="min-h-[120px] w-full rounded-xl border border-border/50 bg-background/50 px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/50 transition-all"
                      value={newProject.description}
                      onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" className="w-full h-11 text-base font-semibold interactive-element" disabled={loading}>
                    {loading ? 'Initializing...' : 'Launch Project'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {projects.length === 0 ? (
        <Card className="border-dashed border-2 border-border/30 py-20 flex flex-col items-center justify-center text-center bg-card/20 glass-card">
          <div className="bg-primary/10 p-5 rounded-2xl mb-6 text-primary">
            <FolderKanban className="h-10 w-10" />
          </div>
          <CardTitle className="text-2xl font-bold">No active projects</CardTitle>
          <CardDescription className="mt-3 text-base max-w-sm">
            {userRole === 'leader' 
              ? 'Get started by creating your first project container.' 
              : 'Wait for a team lead to assign you to a project.'}
          </CardDescription>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Card className="group border-border/40 bg-card/40 backdrop-blur-md hover:bg-card/60 transition-all duration-300 shadow-sm hover:shadow-xl glass-card overflow-hidden h-full flex flex-col">
                  <CardHeader className="flex-1 pb-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <FolderKanban size={20} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 bg-muted px-2 py-1 rounded">
                        Project
                      </span>
                    </div>
                    <CardTitle className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors mb-2">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3 text-sm leading-relaxed text-muted-foreground/80">
                      {project.description || 'Seamlessly track agile cycles and user stories in this space.'}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="flex justify-between items-center border-t border-border/20 pt-4 pb-4 px-4 bg-background/20 mt-auto">
                    <span className="text-[11px] font-medium text-muted-foreground/60">
                      Started {new Date(project.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <div className="flex gap-2">
                      {userRole === 'leader' && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                          onClick={() => handleDelete(project.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                      <Link href={`/project/${project.id}`}>
                        <Button variant="secondary" size="sm" className="h-8 px-4 font-semibold group/btn interactive-element">
                          Enter
                          <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}

