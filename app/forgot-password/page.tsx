"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Navigation } from "@/components/navigation"
import Link from "next/link"
import { useState } from "react"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate password reset process
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitted(true)
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navigation />

      <main className="container mx-auto px-6 pt-24 pb-16">
        <div className="max-w-md mx-auto">
          <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700">
            {!isSubmitted ? (
              <>
                <div className="text-center mb-8">
                  <h1 className="text-3xl font-bold mb-2">Reset Password</h1>
                  <p className="text-slate-400">Enter your email to receive a reset link.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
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

                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
                    {isLoading ? "Sending..." : "Send Reset Link"}
                  </Button>
                </form>

                <div className="text-center mt-6">
                  <Link href="/login" className="text-blue-400 hover:text-blue-300">
                    Back to Login
                  </Link>
                </div>
              </>
            ) : (
              <div className="text-center">
                <h1 className="text-3xl font-bold mb-4">Check Your Email</h1>
                <p className="text-slate-400 mb-6">We've sent a password reset link to {email}</p>
                <Button asChild className="bg-blue-600 hover:bg-blue-700">
                  <Link href="/login">Back to Login</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
