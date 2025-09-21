"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navigation } from "@/components/navigation"
import Link from "next/link"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const { login, isLoading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const success = await login(email, password)

    if (!success) {
      setError("Invalid credentials. Try teacher@demo.com or student@demo.com")
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navigation />

      <main className="container mx-auto px-6 pt-24 pb-16">
        <div className="max-w-md mx-auto">
          <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
              <p className="text-slate-400">Sign in to continue to your Grademate account.</p>
            </div>

            <div className="mb-6 p-4 bg-blue-600/10 border border-blue-600/20 rounded-lg">
              <p className="text-blue-400 text-sm font-medium mb-2">Demo Credentials:</p>
              <p className="text-slate-300 text-xs">Teacher: teacher@demo.com</p>
              <p className="text-slate-300 text-xs">Student: student@demo.com</p>
              <p className="text-slate-300 text-xs">Password: any</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-lg">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300">
                  Email address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-300">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <div className="text-right">
                <Link href="/forgot-password" className="text-blue-400 hover:text-blue-300 text-sm">
                  Forgot your password?
                </Link>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Login"}
              </Button>
            </form>

            <div className="text-center mt-6">
              <p className="text-slate-400">
                Don't have an account?{" "}
                <Link href="/signup" className="text-blue-400 hover:text-blue-300">
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
