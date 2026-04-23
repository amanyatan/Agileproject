'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createProject(title: string, description: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) throw new Error('Not authenticated')

  const { data, error } = await supabase
    .from('projects')
    .insert({
      title,
      description,
      created_by: user.id,
    })
    .select()
    .single()

  if (error) throw error

  revalidatePath('/dashboard')
  return data
}

export async function deleteProject(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from('projects').delete().eq('id', id)

  if (error) throw error

  revalidatePath('/dashboard')
  return { success: true }
}

export async function getProjects() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getProjectDetails(id: string) {
  const supabase = await createClient()
  
  const { data: project, error: pError } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()

  if (pError) throw pError

  const { data: stories, error: sError } = await supabase
    .from('user_stories')
    .select('*')
    .eq('project_id', id)
    .order('created_at', { ascending: true })

  if (sError) throw sError

  return { project, stories }
}
