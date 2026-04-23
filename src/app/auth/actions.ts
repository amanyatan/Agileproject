'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { UserRole } from '@/types'

export async function login(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: error.message }
  }

  redirect('/dashboard')
}

export async function signup(email: string, password: string, name: string, role: UserRole, avatarUrl?: string) {
  const supabase = await createClient()

  // 1. Sign up user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: name,
        role: role,
      },
    },
  })

  if (authError) {
    return { error: authError.message }
  }

  if (authData.user) {
    // 2. Create profile in users table
    const { error: profileError } = await supabase.from('users').upsert({
      id: authData.user.id,
      name,
      role,
      avatar_url: avatarUrl || null,
    })

    if (profileError) {
      return { error: profileError.message }
    }
  }

  return { success: true }
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

export async function getUser() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

  return { user, profile }
}
