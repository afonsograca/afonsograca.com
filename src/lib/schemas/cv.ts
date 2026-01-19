interface Education {
  degree: string
  institution: string
  location: string
  from: Date
  to?: Date
  grade?: string
  tint: string
}

interface Employment {
  company: string
  position: string
  location: string
  from: Date
  to?: Date
  about?: string[]
  tint: string
}

export interface CV {
  name: string
  tagline: string
  profile: string
  photo: string
  dateOfBirth: Date
  origin: string
  currentLocation: string
  email: string
  phone: string
  website: string
  linkedin: string
  github: string
  skills?: string[]
  interests?: string[]
  education: Education[]
  employmentHistory: Employment[]
}
