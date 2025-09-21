"use client"

import type React from "react"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function CreateExamPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: "",
    course: "",
    description: "",
    dueDate: "",
    duration: "",
    totalMarks: "",
    passingMarks: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const newExam = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString(),
      status: "Active",
    }

    // Get existing exams from localStorage
    const existingExams = JSON.parse(localStorage.getItem("exams") || "[]")

    // Add new exam
    const updatedExams = [...existingExams, newExam]

    // Save back to localStorage
    localStorage.setItem("exams", JSON.stringify(updatedExams))

    console.log("Creating exam:", formData)
    // Redirect back to exams page
    router.push("/exams")
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="sm" className="text-slate-400 hover:text-white">
            <Link href="/exams">← Back to Exams</Link>
          </Button>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Create New Exam</h1>
          <p className="text-slate-400">Set up a new exam for your students</p>
        </div>

        {/* Create Exam Form */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">Exam Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-slate-300">
                    Exam Title
                  </Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    placeholder="e.g., Midterm Exam"
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="course" className="text-slate-300">
                    Course
                  </Label>
                  <Input
                    id="course"
                    value={formData.course}
                    onChange={(e) => handleChange("course", e.target.value)}
                    placeholder="e.g., Introduction to Computer Science"
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-slate-300">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  placeholder="Brief description of the exam content and instructions"
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 min-h-[100px]"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="dueDate" className="text-slate-300 flex items-center gap-2">
                    📅 Due Date
                  </Label>
                  <Input
                    id="dueDate"
                    type="datetime-local"
                    value={formData.dueDate}
                    onChange={(e) => handleChange("dueDate", e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="duration" className="text-slate-300 flex items-center gap-2">
                    ⏰ Duration (minutes)
                  </Label>
                  <Input
                    id="duration"
                    type="number"
                    value={formData.duration}
                    onChange={(e) => handleChange("duration", e.target.value)}
                    placeholder="120"
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="totalMarks" className="text-slate-300">
                    Total Marks
                  </Label>
                  <Input
                    id="totalMarks"
                    type="number"
                    value={formData.totalMarks}
                    onChange={(e) => handleChange("totalMarks", e.target.value)}
                    placeholder="100"
                    className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="passingMarks" className="text-slate-300">
                  Passing Marks
                </Label>
                <Input
                  id="passingMarks"
                  type="number"
                  value={formData.passingMarks}
                  onChange={(e) => handleChange("passingMarks", e.target.value)}
                  placeholder="40"
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                  required
                />
              </div>

              <div className="flex gap-4 pt-4">
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                  Create Exam
                </Button>
                <Button
                  asChild
                  type="button"
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 bg-transparent"
                >
                  <Link href="/exams">Cancel</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
