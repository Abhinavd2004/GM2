"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState, useEffect } from "react"

export default function ExamsPage() {
  const [exams, setExams] = useState([])

  useEffect(() => {
    // Load exams from localStorage on component mount
    const savedExams = JSON.parse(localStorage.getItem("exams") || "[]")

    // If no saved exams, use default data
    if (savedExams.length === 0) {
      const defaultExams = [
        {
          id: "1",
          title: "Midterm Exam 1",
          course: "Introduction to Computer Science",
          dueDate: "2024-10-26T10:00",
          students: 25,
          status: "In Progress",
          graded: 20,
          totalMarks: "100",
          passingMarks: "40",
          duration: "120",
        },
        {
          id: "2",
          title: "Final Exam",
          course: "Data Structures",
          dueDate: "2024-12-15T14:00",
          students: 30,
          status: "Completed",
          graded: 30,
          totalMarks: "100",
          passingMarks: "50",
          duration: "180",
        },
        {
          id: "3",
          title: "Quiz 1",
          course: "Algorithms",
          dueDate: "2024-11-05T09:00",
          students: 20,
          status: "Completed",
          graded: 20,
          totalMarks: "50",
          passingMarks: "25",
          duration: "60",
        },
      ]
      localStorage.setItem("exams", JSON.stringify(defaultExams))
      setExams(defaultExams)
    } else {
      setExams(savedExams)
    }
  }, [])

  const formatDate = (dateString) => {
    if (!dateString) return "Not set"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Exams</h1>
            <p className="text-slate-400">Manage all your exams and assignments</p>
          </div>
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/exams/create">
              <span className="mr-2">➕</span>
              Create Exam
            </Link>
          </Button>
        </div>

        {/* Exams Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam) => (
            <Card key={exam.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-white text-lg mb-2">{exam.title}</CardTitle>
                    <p className="text-slate-400 text-sm">{exam.course}</p>
                  </div>
                  <Badge
                    variant={exam.status === "Completed" ? "default" : "secondary"}
                    className={exam.status === "Completed" ? "bg-green-600 text-white" : "bg-blue-600 text-white"}
                  >
                    {exam.status || "Active"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <span>📅</span>
                  Due: {formatDate(exam.dueDate)}
                </div>
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <span>⏰</span>
                  Duration: {exam.duration || "N/A"} minutes
                </div>
                <div className="flex items-center gap-2 text-slate-300 text-sm">
                  <span>📊</span>
                  Total Marks: {exam.totalMarks || "N/A"}
                </div>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 bg-transparent"
                >
                  <Link href={`/grading/${exam.title.toLowerCase().replace(/\s+/g, "-")}`}>View Details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {exams.length === 0 && (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="py-12 text-center">
              <p className="text-slate-400 text-lg mb-4">No exams created yet</p>
              <Button asChild className="bg-blue-600 hover:bg-blue-700">
                <Link href="/exams/create">Create Your First Exam</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
