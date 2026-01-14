export interface Project {
  name: string
  slug: string
  description: string
  date: Date
  url?: string
  githubUrl?: string
  tags: string[]
  asset?: string
}

export interface ProjectDetails extends Project {
  role: string
  for: string
  stack: string[]
  content: string
}
