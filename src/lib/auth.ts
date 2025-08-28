import { useContext } from 'react'
import { AuthContext } from '@/components/auth/AuthProvider'

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Export the User interface for type safety
export interface User {
  id: string
  name: string
  email: string
  role: 'student' | 'admin'
}

// Export the AuthContextType for external use
export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  loading: boolean
}
