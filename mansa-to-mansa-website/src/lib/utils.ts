import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function slugify(str: string) {
  return str
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Accessibility helpers
export function generateId(prefix: string = 'id') {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`
}

// SEO helpers
export function truncateText(text: string, maxLength: number = 160) {
  return text.length > maxLength ? text.substring(0, maxLength) + '...' : text
}