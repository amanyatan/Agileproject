'use client'

import { useState, useEffect } from 'react'
import { Task, UserRole } from '@/types'
import { createTask, updateTaskStatus, deleteTask, getTasks } from '@/app/project/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { toast } from 'sonner'
import { Plus, X, ListTodo } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface TaskListProps {
  storyId: string
  projectId: string
  userRole?: UserRole
}

export function TaskList({ storyId, projectId, userRole }: TaskListProps) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [showAdd, setShowAdd] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks(storyId)
        setTasks(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    loadTasks()
  }, [storyId])

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTaskTitle.trim()) return

    try {
      const task = await createTask(storyId, projectId, newTaskTitle, '')
      setTasks([...tasks, task])
      setNewTaskTitle('')
      setShowAdd(false)
      toast.success('Task added')
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const handleToggleStatus = async (task: Task) => {
    const newStatus = task.status === 'done' ? 'todo' : 'done'
    try {
      await updateTaskStatus(task.id, projectId, newStatus)
      setTasks(tasks.map(t => t.id === task.id ? { ...t, status: newStatus } : t))
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const handleDeleteTask = async (id: string) => {
    try {
      await deleteTask(id, projectId)
      setTasks(tasks.filter(t => t.id !== id))
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  if (loading) return <div className="text-[10px] text-muted-foreground/60 font-bold uppercase tracking-widest animate-pulse">Synchronizing...</div>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-border/10 pb-2">
        <span className="text-[10px] font-bold text-muted-foreground/80 uppercase tracking-widest flex items-center gap-1.5">
          <ListTodo size={13} className="text-primary/60" />
          Sub-Tasks ({tasks.filter(t => t.status === 'done').length}/{tasks.length})
        </span>
        <Button 
            variant="ghost" 
            size="sm" 
            className="h-6 px-2 text-[10px] font-bold uppercase tracking-wider hover:bg-primary/10 hover:text-primary transition-colors" 
            onClick={() => setShowAdd(!showAdd)}
        >
            <Plus size={13} className="mr-1" />
            New
        </Button>
      </div>

      <div className="space-y-2.5">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 5 }}
              className="flex items-center gap-3 group/task p-2 rounded-lg hover:bg-primary/5 transition-colors"
            >
              <Checkbox 
                checked={task.status === 'done'} 
                onCheckedChange={() => handleToggleStatus(task)}
                className="h-4 w-4 border-border/40 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all"
              />
              <span className={`text-xs flex-1 truncate font-medium transition-all ${task.status === 'done' ? 'line-through text-muted-foreground/40' : 'text-foreground/90'}`}>
                {task.title}
              </span>
              <button 
                onClick={() => handleDeleteTask(task.id)}
                className="opacity-0 group-hover/task:opacity-100 text-muted-foreground/30 hover:text-destructive transition-all p-1"
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {showAdd && (
          <form onSubmit={handleAddTask} className="flex gap-2 p-1">
            <Input 
              value={newTaskTitle}
              onChange={e => setNewTaskTitle(e.target.value)}
              placeholder="Task name..."
              className="h-9 text-xs bg-background/40 border-border/40 focus:border-primary/50"
              autoFocus
            />
            <Button size="sm" className="h-9 px-4 font-bold text-[11px] uppercase tracking-wider interactive-element" type="submit">
              Add
            </Button>
          </form>
        )}
      </div>
    </div>
  )
}

