'use client'

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'

interface User {
  id: string
  email: string
  name: string
  image: string
  bio?: string
  location?: string
  website?: string
  phone?: string
  birthDate?: string
}

interface AuthContextType {
  user: User | null
  signIn: (email: string, password: string) => Promise<boolean>
  signOut: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEY = 'travelverse-user'

export function AuthProvider({ children }: { children: ReactNode }): React.JSX.Element {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Initialize user from localStorage on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_KEY)
      if (savedUser) {
        setUser(JSON.parse(savedUser) as User)
      }
    } catch (error) {
      console.error('Failed to load user from storage:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  const signIn = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      // Demo authentication
      if (email === 'demo@travelverse.com' && password === 'demo123') {
        const demoUser: User = {
          id: '1',
          email,
          name: 'Demo User',
          image: '/placeholder.svg?height=100&width=100&text=DU',
        }
        setUser(demoUser)
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(demoUser))
        } catch (error) {
          console.error('Failed to save user to storage:', error)
        }
        return true
      }
      return false
    },
    []
  )

  const signOut = useCallback((): void => {
    setUser(null)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error('Failed to remove user from storage:', error)
    }
  }, [])

  const contextValue: AuthContextType = {
    user,
    signIn,
    signOut,
    loading,
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
