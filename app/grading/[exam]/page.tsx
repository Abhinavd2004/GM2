"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Eye, FileText } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function GradingPage({ params }: { params: { exam: string } }) {
  const [gradingProgress] = useState(75)

  const examTitle = params.exam.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
  const dueDate = "Oct 26, 2024"

  const gradedSheets = [
    { student: "Ethan Harper", status: "Graded", grade: "85/100", id: "1" },
    { student: "Olivia Bennett", status: "Graded", grade: "92/100", id: "2" },
    { student: "Noah Carter", status: "Graded", grade: "78/100", id: "3" },
  ]

  const ungradedSheets = [
    { student: "Sophia Reynolds", status: "Ungraded", grade: "-", id: "4" },
    { student: "Jackson Hayes", status: "Ungraded", grade: "-", id: "5" },
    { student: "Isabella Morgan", status: "Ungraded", grade: "-", id: "6" },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Exam 1: {examTitle}</h1>
          <p className="text-slate-400">Due: {dueDate}</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="grading" className="w-full">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-slate-700">
              Overview
            </TabsTrigger>
            <TabsTrigger value="grading" className="data-[state=active]:bg-slate-700 data-[state=active]:text-blue-400">
              Grading
            </TabsTrigger>
            <TabsTrigger value="results" className="data-[state=active]:bg-slate-700">
              Results
            </TabsTrigger>
          </TabsList>

          <TabsContent value="grading" className="space-y-6">
            {/* Grading Progress */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-xl">Grading Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-300">Progress</span>
                  <span className="text-white font-semibold">{gradingProgress}%</span>
                </div>
                <Progress value={gradingProgress} className="h-2" />
                <p className="text-slate-400 text-sm">75/100 students graded</p>
              </CardContent>
            </Card>

            {/* Graded Answer Sheets */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-xl">Graded Answer Sheets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">STUDENT</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">STATUS</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">GRADE</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gradedSheets.map((sheet) => (
                        <tr key={sheet.id} className="border-b border-slate-700/50">
                          <td className="py-4 px-4 text-white font-medium">{sheet.student}</td>
                          <td className="py-4 px-4">
                            <Badge className="bg-green-600 text-white">{sheet.status}</Badge>
                          </td>
                          <td className="py-4 px-4 text-slate-300">{sheet.grade}</td>
                          <td className="py-4 px-4">
                            <Button asChild variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                              <Link href={`/results/${sheet.id}`}>
                                <Eye className="w-4 h-4 mr-1" />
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

            {/* Ungraded Answer Sheets */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-xl">Ungraded Answer Sheets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">STUDENT</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">STATUS</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">GRADE</th>
                        <th className="text-left py-3 px-4 text-slate-300 font-medium">ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ungradedSheets.map((sheet) => (
                        <tr key={sheet.id} className="border-b border-slate-700/50">
                          <td className="py-4 px-4 text-white font-medium">{sheet.student}</td>
                          <td className="py-4 px-4">
                            <Badge variant="secondary" className="bg-orange-600 text-white">
                              {sheet.status}
                            </Badge>
                          </td>
                          <td className="py-4 px-4 text-slate-300">{sheet.grade}</td>
                          <td className="py-4 px-4">
                            <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                              <FileText className="w-4 h-4 mr-1" />
                              Grade
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Publish Results Button */}
            <div className="flex justify-end">
              <Button className="bg-blue-600 hover:bg-blue-700" size="lg">
                Publish Results
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="overview">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <p className="text-slate-400">Exam overview content would go here...</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="results">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <p className="text-slate-400">Results analysis would go here...</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
