export interface User {
  id: string
  name: string
  email: string
  image?: string
  bio?: string
  location?: string
  website?: string
  joinedAt: Date
  followers: number
  following: number
  posts: number
  // Niche-specific stats
  fitnessStreak?: number
  tripsCompleted?: number
  coursesCompleted?: number
  totalPoints: number
  level: number
  badges: Badge[]
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  color: string
  unlockedAt?: Date
}

export interface Post {
  id: string
  userId: string
  user: User
  content: string
  images?: string[]
  type: "text" | "image" | "workout" | "trip" | "study"
  likes: number
  comments: number
  shares: number
  createdAt: Date
  hashtags: string[]
  mentions: string[]
  community?: string
}

export interface Community {
  id: string
  name: string
  description: string
  image: string
  members: number
  category: "fitness" | "travel" | "learning"
  isJoined: boolean
}

export interface WorkoutLog {
  id: string
  userId: string
  date: Date
  type: "cardio" | "strength" | "flexibility" | "sports"
  duration: number // minutes
  exercises: Exercise[]
  notes?: string
  calories?: number
}

export interface Exercise {
  id: string
  name: string
  sets?: number
  reps?: number
  weight?: number
  duration?: number
  distance?: number
}

export interface TripLog {
  id: string
  userId: string
  title: string
  destination: string
  startDate: Date
  endDate: Date
  description: string
  images: string[]
  coordinates?: {
    lat: number
    lng: number
  }
  budget?: number
  rating?: number
  highlights: string[]
}

export interface StudySession {
  id: string
  userId: string
  subject: string
  topic: string
  duration: number // minutes
  date: Date
  notes?: string
  difficulty: 1 | 2 | 3 | 4 | 5
  completed: boolean
}

export interface StudyGroup {
  id: string
  name: string
  subject: string
  description: string
  members: User[]
  createdBy: string
  createdAt: Date
  isActive: boolean
}
