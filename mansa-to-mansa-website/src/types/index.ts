// Team member types
export interface TeamMember {
  id: number
  name: string
  position: string
  image: string
  socialLinks: {
    instagram?: string
    twitter?: string
    linkedin?: string
    github?: string
  }
  bio?: string
}

// Project types
export interface Project {
  id: number
  title: string
  description: string
  status: 'Active' | 'Planning' | 'Completed'
  participants: string
  location: string
  startDate?: string
  endDate?: string
  imageUrl: string
  tags: string[]
  githubUrl?: string
  liveUrl?: string
}

export interface FutureProject {
  id: number
  title: string
  description: string
  status: 'Concept' | 'Planning' | 'Development'
  participants: string
  location: string
  launchDate: string
  imageUrl: string
  tags: string[]
}

// Event types
export interface Event {
  id: string
  title: string
  description: string
  date: string
  location: string
  imageUrl?: string
  registrationLink?: string
  category: 'Workshop' | 'Networking' | 'Conference' | 'Webinar'
  isUpcoming: boolean
}

// Blog/News types
export interface BlogPost {
  id: string
  title: string
  content: string
  excerpt: string
  author: string
  publishedAt: string
  imageUrl?: string
  tags: string[]
  slug: string
}

// Mentorship types
export interface MentorProfile {
  id: string
  name: string
  expertise: string[]
  bio: string
  experience: string
  imageUrl?: string
  linkedinUrl?: string
  availability: boolean
}

export interface MentorshipApplication {
  fullName: string
  email: string
  type: 'mentor' | 'mentee'
  expertise?: string
  goals?: string
  experienceLevel?: string
}

// Form types
export interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

export interface NewsletterForm {
  email: string
}

// Search types
export interface SearchResult {
  id: string
  type: 'page' | 'project' | 'event' | 'blog'
  title: string
  description: string
  url: string
}

// Navigation types
export interface NavigationItem {
  name: string
  href: string
  children?: NavigationItem[]
}

// API Response types
export interface ApiResponse<T = any> {
  data?: T
  error?: string
  message?: string
}