import type { ReactNode } from 'react'
import { createContext, useContext, useState } from 'react'

export type UserRole = 'admin' | 'user' | 'guest' | 'patient' | 'therapist'

type AuthState = {
  isAuthenticated: boolean
  role: UserRole | null
  name: string | null
}

type AuthContextValue = AuthState & {
  login: (name: string, role: UserRole) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    role: null,
    name: null,
  })

  const login = (name: string, role: UserRole) => {
    setState({ isAuthenticated: true, role, name })
  }

  const logout = () => {
    setState({ isAuthenticated: false, role: null, name: null })
  }

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}

