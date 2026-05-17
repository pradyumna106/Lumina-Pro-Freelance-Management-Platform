'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export interface UserProfile {
  name: string
  email: string
  companyName: string
  address: string
  city: string
  phone: string
}

interface UserContextType {
  user: UserProfile | null
  setUser: (user: UserProfile) => void
  isLoading: boolean
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load user data from localStorage
    const storedUser = localStorage.getItem('userProfile')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Failed to parse user profile:', error)
      }
    }
    setIsLoading(false)
  }, [])

  const handleSetUser = (newUser: UserProfile) => {
    setUser(newUser)
    localStorage.setItem('userProfile', JSON.stringify(newUser))
  }

  return (
    <UserContext.Provider value={{ user, setUser: handleSetUser, isLoading }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}
