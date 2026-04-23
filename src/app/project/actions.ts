'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

// Stories
export async function createStory(projectId: string, title: string, description: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('user_stories')
    .insert({ project_id: projectId, title, description, status: 'todo' })
    .select()
    .single()

  if (error) throw error
  revalidatePath(`/project/${projectId}`)
  return data
}

export async function deleteStory(id: string, projectId: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('user_stories').delete().eq('id', id)
  if (error) throw error
  revalidatePath(`/project/${projectId}`)
}

export async function updateStoryStatus(id: string, projectId: string, status: string) {
  const supabase = await createClient()
  await supabase.from('user_stories').update({ status }).eq('id', id)
  revalidatePath(`/project/${projectId}`)
}

// Tasks
export async function createTask(storyId: string, projectId: string, title: string, description: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('tasks')
    .insert({ story_id: storyId, title, description, status: 'todo' })
    .select()
    .single()

  if (error) throw error
  revalidatePath(`/project/${projectId}`)
  return data
}

export async function updateTaskStatus(id: string, projectId: string, status: string) {
  const supabase = await createClient()
  await supabase.from('tasks').update({ status }).eq('id', id)
  revalidatePath(`/project/${projectId}`)
}

export async function deleteTask(id: string, projectId: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('tasks').delete().eq('id', id)
  if (error) throw error
  revalidatePath(`/project/${projectId}`)
}

export async function getTasks(storyId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('story_id', storyId)
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}
