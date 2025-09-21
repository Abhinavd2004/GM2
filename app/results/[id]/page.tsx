"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"

const gradeDistribution = [
  { grade: "A", count: 15 },
  { grade: "B", count: 25 },
  { grade: "C", count: 20 },
  { grade: "D", count: 8 },
  { grade: "F", count: 2 },
]

export default function ResultsPage({ params }: { params: { id: string } }) {
  const studentResult = {
    name: "Ethan Harper",
    assignment: "Midterm Exam",
    course: "Introduction to Computer Science",
    dueDate: "October 26, 2024",
    grade: "A",
    score: 92,
    totalScore: 100,
    feedback:
      "Excellent work! Your understanding of the core concepts is evident in your responses. Keep up the great effort!",
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Assignment Results</h1>
          <p className="text-slate-400">
            View your individual grades, feedback, and performance summary for this assignment.
          </p>
        </div>

        {/* Assignment Details */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">Assignment Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-slate-400 text-sm mb-1">Assignment Name</p>
                <p className="text-white font-medium">{studentResult.assignment}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">Course</p>
                <p className="text-white font-medium">{studentResult.course}</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-1">Due Date</p>
                <p className="text-white font-medium">{studentResult.dueDate}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Your Performance */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">Your Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-blue-600 rounded-lg flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">{studentResult.grade}</span>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Grade</p>
                    <p className="text-white font-medium">Grade {studentResult.grade}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Score</span>
                  <span className="text-white font-semibold text-2xl">
                    {studentResult.score}/{studentResult.totalScore}
                  </span>
                </div>
                <Progress value={(studentResult.score / studentResult.totalScore) * 100} className="h-3" />
              </div>
            </div>

            <div className="mt-6 p-4 bg-slate-700 rounded-lg">
              <p className="text-slate-400 text-sm mb-2">Feedback</p>
              <p className="text-white">{studentResult.feedback}</p>
            </div>
          </CardContent>
        </Card>

        {/* Overall Class Performance */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">Overall Class Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-slate-400 text-sm">Distribution of Grades</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gradeDistribution}>
                    <XAxis dataKey="grade" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                    <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
