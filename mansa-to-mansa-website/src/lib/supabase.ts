import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for database tables
export interface User {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  location: string
  image_url?: string
  registration_link?: string
  created_at: string
  updated_at: string
}

export interface MentorshipApplication {
  id: string
  full_name: string
  email: string
  type: 'mentor' | 'mentee'
  expertise?: string
  goals?: string
  experience_level?: string
  created_at: string
}

// Auth helpers
export const auth = {
  signUp: async (email: string, password: string, fullName: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })
    return { data, error }
  },

  signIn: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  },

  signOut: async () => {
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  getCurrentUser: async () => {
    const { data: { user } } = await supabase.auth.getUser()
    return user
  },
}

// Database helpers
export const db = {
  // Events
  getEvents: async () => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('date', { ascending: true })
    return { data, error }
  },

  createEvent: async (event: Omit<Event, 'id' | 'created_at' | 'updated_at'>) => {
    const { data, error } = await supabase
      .from('events')
      .insert(event)
      .select()
      .single()
    return { data, error }
  },

  // Mentorship applications
  submitMentorshipApplication: async (application: Omit<MentorshipApplication, 'id' | 'created_at'>) => {
    const { data, error } = await supabase
      .from('mentorship_applications')
      .insert(application)
      .select()
      .single()
    return { data, error }
  },

  getMentorshipApplications: async () => {
    const { data, error } = await supabase
      .from('mentorship_applications')
      .select('*')
      .order('created_at', { ascending: false })
    return { data, error }
  },
}