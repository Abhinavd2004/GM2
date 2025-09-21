"use client"

import type React from "react"

import { ProtectedRoute } from "@/components/protected-route"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState, useRef } from "react"
import Link from "next/link"

export default function DashboardPage() {
  const [examTitle, setExamTitle] = useState("")
  const [questionPaper, setQuestionPaper] = useState<File | null>(null)
  const [answerScripts, setAnswerScripts] = useState<File | null>(null)
  const questionPaperRef = useRef<HTMLInputElement>(null)
  const answerScriptsRef = useRef<HTMLInputElement>(null)

  const handleQuestionPaperClick = () => {
    questionPaperRef.current?.click()
  }

  const handleAnswerScriptsClick = () => {
    answerScriptsRef.current?.click()
  }

  const handleQuestionPaperChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setQuestionPaper(file)
    }
  }

  const handleAnswerScriptsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setAnswerScripts(file)
    }
  }

  const handleStartGrading = () => {
    if (!examTitle.trim()) {
      alert("Please enter an exam title")
      return
    }
    if (!questionPaper) {
      alert("Please upload a question paper")
      return
    }
    if (!answerScripts) {
      alert("Please upload answer scripts")
      return
    }

    console.log("Starting grading with:", { examTitle, questionPaper, answerScripts })
    alert("Grading started successfully!")
  }

  const submittedAssignments = [
    {
      title: "Midterm Exam 1",
      submitted: 25,
      graded: 20,
      status: "In Progress",
    },
    {
      title: "Final Exam",
      submitted: 30,
      graded: 30,
      status: "Completed",
    },
    {
      title: "Quiz 1",
      submitted: 20,
      graded: 20,
      status: "Completed",
    },
  ]

  return (
    <ProtectedRoute requiredRole="teacher">
      <DashboardLayout>
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-slate-400">Manage your exams and view grading progress</p>
          </div>

          {/* Upload Exam Section */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-xl">Upload Exam</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="examTitle" className="text-slate-300">
                  Exam Title
                </Label>
                <Input
                  id="examTitle"
                  value={examTitle}
                  onChange={(e) => setExamTitle(e.target.value)}
                  placeholder="e.g., Midterm Exam"
                  className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Question Paper Upload */}
                <div className="space-y-4">
                  <Label className="text-slate-300">Question Paper</Label>
                  <input
                    ref={questionPaperRef}
                    type="file"
                    accept=".pdf,.docx,.doc"
                    onChange={handleQuestionPaperChange}
                    className="hidden"
                  />
                  <div
                    onClick={handleQuestionPaperClick}
                    className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-slate-500 transition-colors cursor-pointer"
                  >
                    <div className="text-4xl mb-4">📄</div>
                    {questionPaper ? (
                      <div>
                        <p className="text-green-400 mb-2">✓ {questionPaper.name}</p>
                        <p className="text-slate-500 text-sm">Click to change file</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-slate-300 mb-2">
                          <span className="text-blue-400 hover:text-blue-300">Upload a file</span> or drag and drop
                        </p>
                        <p className="text-slate-500 text-sm">PDF, DOCX up to 10MB</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Answer Scripts Upload */}
                <div className="space-y-4">
                  <Label className="text-slate-300">Answer Scripts</Label>
                  <input
                    ref={answerScriptsRef}
                    type="file"
                    accept=".zip,.rar"
                    onChange={handleAnswerScriptsChange}
                    className="hidden"
                  />
                  <div
                    onClick={handleAnswerScriptsClick}
                    className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center hover:border-slate-500 transition-colors cursor-pointer"
                  >
                    <div className="text-4xl mb-4">📦</div>
                    {answerScripts ? (
                      <div>
                        <p className="text-green-400 mb-2">✓ {answerScripts.name}</p>
                        <p className="text-slate-500 text-sm">Click to change file</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-slate-300 mb-2">
                          <span className="text-blue-400 hover:text-blue-300">Upload a .zip</span> or drag and drop
                        </p>
                        <p className="text-slate-500 text-sm">ZIP up to 100MB</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <Button onClick={handleStartGrading} className="bg-blue-600 hover:bg-blue-700" size="lg">
                <span className="mr-2">▶</span>
                Start Grading
              </Button>
            </CardContent>
          </Card>

          {/* Submitted Assignments */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-xl">Submitted Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4 text-slate-300 font-medium">EXAM TITLE</th>
                      <th className="text-left py-3 px-4 text-slate-300 font-medium">SUBMITTED</th>
                      <th className="text-left py-3 px-4 text-slate-300 font-medium">GRADED</th>
                      <th className="text-left py-3 px-4 text-slate-300 font-medium">STATUS</th>
                      <th className="text-left py-3 px-4 text-slate-300 font-medium">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submittedAssignments.map((assignment, index) => (
                      <tr key={index} className="border-b border-slate-700/50">
                        <td className="py-4 px-4 text-white font-medium">{assignment.title}</td>
                        <td className="py-4 px-4 text-slate-300">{assignment.submitted}</td>
                        <td className="py-4 px-4 text-slate-300">{assignment.graded}</td>
                        <td className="py-4 px-4">
                          <Badge
                            variant={assignment.status === "Completed" ? "default" : "secondary"}
                            className={
                              assignment.status === "Completed" ? "bg-green-600 text-white" : "bg-blue-600 text-white"
                            }
                          >
                            {assignment.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <Button asChild variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                            <Link href={`/grading/${assignment.title.toLowerCase().replace(/\s+/g, "-")}`}>
                              <span className="mr-1">👁</span>
                              View
                            </Link>
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
