'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: string
  name: string
  email: string
  role: 'student' | 'admin'
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  loading: boolean
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      try {
        // Check localStorage or cookies for existing token
        const token = localStorage.getItem('auth_token')
        if (token) {
          // Validate token with backend
          // For now, simulate a user
          setUser({
            id: '1',
            name: 'Demo User',
            email: 'demo@example.com',
            role: 'student'
          })
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      setLoading(true)
      // TODO: Implement actual login API call
      // For now, simulate successful login
      const mockUser = {
        id: '1',
        name: 'Demo User',
        email: email,
        role: 'student' as const
      }
      
      setUser(mockUser)
      localStorage.setItem('auth_token', 'mock_token')
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (error) {
      console.error('Login failed:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signup = async (name: string, email: string, password: string) => {
    try {
      setLoading(true)
      // TODO: Implement actual signup API call
      // For now, simulate successful signup
      const mockUser = {
        id: '1',
        name: name,
        email: email,
        role: 'student' as const
      }
      
      setUser(mockUser)
      localStorage.setItem('auth_token', 'mock_token')
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
    } catch (error) {
      console.error('Signup failed:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_token')
  }

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
