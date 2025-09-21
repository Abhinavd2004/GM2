"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { StudentLayout } from "@/components/student-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, BookOpen, TrendingUp, Award } from "lucide-react"
import Link from "next/link"

export default function StudentDashboardPage() {
  const studentData = {
    name: "Alex Johnson",
    studentId: "ST2024001",
    currentGPA: 3.7,
    completedExams: 8,
    upcomingExams: 2,
  }

  const recentExams = [
    {
      id: 1,
      title: "Midterm Exam",
      course: "Introduction to Computer Science",
      grade: "A",
      score: 92,
      date: "Oct 26, 2024",
      status: "Graded",
    },
    {
      id: 2,
      title: "Quiz 2",
      course: "Data Structures",
      grade: "B+",
      score: 87,
      date: "Oct 20, 2024",
      status: "Graded",
    },
    {
      id: 3,
      title: "Assignment 3",
      course: "Algorithms",
      grade: "A-",
      score: 89,
      date: "Oct 15, 2024",
      status: "Graded",
    },
  ]

  const upcomingExams = [
    {
      title: "Final Exam",
      course: "Introduction to Computer Science",
      date: "Dec 15, 2024",
      time: "2:00 PM",
    },
    {
      title: "Midterm Exam",
      course: "Database Systems",
      date: "Nov 28, 2024",
      time: "10:00 AM",
    },
  ]

  return (
    <ProtectedRoute requiredRole="student">
      <StudentLayout>
        <div className="space-y-8">
          {/* Welcome Header */}
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {studentData.name}!</h1>
            <p className="text-slate-400">Here's your academic progress overview</p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Current GPA</p>
                    <p className="text-2xl font-bold text-white">{studentData.currentGPA}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-600/20 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Completed</p>
                    <p className="text-2xl font-bold text-white">{studentData.completedExams}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-600/20 rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Upcoming</p>
                    <p className="text-2xl font-bold text-white">{studentData.upcomingExams}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Courses</p>
                    <p className="text-2xl font-bold text-white">5</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Exam Results */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-xl">Recent Exam Results</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentExams.map((exam) => (
                  <div key={exam.id} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                    <div className="flex-1">
                      <h3 className="text-white font-medium">{exam.title}</h3>
                      <p className="text-slate-400 text-sm">{exam.course}</p>
                      <p className="text-slate-500 text-xs">{exam.date}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-white font-semibold">{exam.score}/100</p>
                        <Badge
                          className={
                            exam.grade.startsWith("A")
                              ? "bg-green-600 text-white"
                              : exam.grade.startsWith("B")
                                ? "bg-blue-600 text-white"
                                : "bg-orange-600 text-white"
                          }
                        >
                          Grade {exam.grade}
                        </Badge>
                      </div>
                      <Link href={`/student/results/${exam.id}`} className="text-blue-400 hover:text-blue-300 text-sm">
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Exams */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-xl">Upcoming Exams</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingExams.map((exam, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-slate-700/50 rounded-lg">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-medium">{exam.title}</h3>
                      <p className="text-slate-400 text-sm">{exam.course}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">{exam.date}</p>
                      <p className="text-slate-400 text-sm">{exam.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </StudentLayout>
    </ProtectedRoute>
  )
}
