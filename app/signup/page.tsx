"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navigation } from "@/components/navigation"
import Link from "next/link"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Shield } from "lucide-react"

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student" as "student" | "teacher",
  })
  const [error, setError] = useState("")
  const { signup, isLoading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match")
      return
    }

    const success = await signup(formData)

    if (!success) {
      setError("Failed to create account. Please try again.")
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navigation />

      <main className="container mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left side - Form */}
          <div className="max-w-md mx-auto lg:mx-0">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-2">Grademate</h1>
              <p className="text-slate-400">Create an account to get started.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 bg-red-600/10 border border-red-600/20 rounded-lg">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-slate-300">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  placeholder="Full Name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  placeholder="Email"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-slate-300">
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  placeholder="Password"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-slate-300">
                  Confirm Password
                </Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  placeholder="Confirm Password"
                  required
                />
              </div>

              {/* Role Selection */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, role: "student" }))}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    formData.role === "student" ? "border-blue-600 bg-blue-600/20" : "border-slate-600 bg-slate-700"
                  }`}
                >
                  <div className="text-center">
                    <div className="font-semibold">Student</div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, role: "teacher" }))}
                  className={`p-4 rounded-lg border-2 transition-colors ${
                    formData.role === "teacher" ? "border-blue-600 bg-blue-600/20" : "border-slate-600 bg-slate-700"
                  }`}
                >
                  <div className="text-center">
                    <div className="font-semibold text-blue-400">Teacher</div>
                  </div>
                </button>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                {isLoading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            <div className="text-center mt-6">
              <p className="text-slate-400">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-400 hover:text-blue-300">
                  Log in
                </Link>
              </p>
            </div>
          </div>

          {/* Right side - Security Info */}
          <div className="text-center lg:text-left">
            <div className="mb-8">
              <div className="w-24 h-24 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <Shield className="w-12 h-12 text-blue-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Secure & Reliable Grading</h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                Join a platform designed for academic integrity and efficiency. Your data is safe with us.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
