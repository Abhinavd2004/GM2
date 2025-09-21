"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  name: string
  email: string
  role: "student" | "teacher"
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  signup: (userData: {
    fullName: string
    email: string
    password: string
    role: "student" | "teacher"
  }) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const savedUser = localStorage.getItem("grademate_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Demo users for testing
    const demoUsers = [
      { id: "1", name: "John Teacher", email: "teacher@demo.com", role: "teacher" as const },
      { id: "2", name: "Jane Student", email: "student@demo.com", role: "student" as const },
    ]

    const foundUser = demoUsers.find((u) => u.email === email)

    if (foundUser) {
      setUser(foundUser)
      localStorage.setItem("grademate_user", JSON.stringify(foundUser))

      if (foundUser.role === "teacher") {
        router.push("/dashboard")
      } else {
        router.push("/student/dashboard")
      }

      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const signup = async (userData: {
    fullName: string
    email: string
    password: string
    role: "student" | "teacher"
  }): Promise<boolean> => {
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newUser: User = {
      id: Date.now().toString(),
      name: userData.fullName,
      email: userData.email,
      role: userData.role,
    }

    setUser(newUser)
    localStorage.setItem("grademate_user", JSON.stringify(newUser))

    if (newUser.role === "teacher") {
      router.push("/dashboard")
    } else {
      router.push("/student/dashboard")
    }

    setIsLoading(false)
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("grademate_user")
    router.push("/")
  }

  return <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
