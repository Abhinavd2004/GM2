"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useState, useEffect } from "react"

export default function StudentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [students, setStudents] = useState([])

  useEffect(() => {
    // Load students from localStorage on component mount
    const savedStudents = JSON.parse(localStorage.getItem("students") || "[]")

    // If no saved students, use default data
    if (savedStudents.length === 0) {
      const defaultStudents = [
        {
          id: "1",
          name: "Ethan Harper",
          email: "ethan.harper@email.com",
          status: "Active",
          examsCompleted: 3,
          studentId: "STU2024001",
          course: "computer-science",
          year: "2nd",
        },
        {
          id: "2",
          name: "Olivia Bennett",
          email: "olivia.bennett@email.com",
          status: "Active",
          examsCompleted: 3,
          studentId: "STU2024002",
          course: "data-structures",
          year: "3rd",
        },
        {
          id: "3",
          name: "Noah Carter",
          email: "noah.carter@email.com",
          status: "Active",
          examsCompleted: 2,
          studentId: "STU2024003",
          course: "algorithms",
          year: "2nd",
        },
        {
          id: "4",
          name: "Sophia Reynolds",
          email: "sophia.reynolds@email.com",
          status: "Inactive",
          examsCompleted: 1,
          studentId: "STU2024004",
          course: "mathematics",
          year: "1st",
        },
        {
          id: "5",
          name: "Jackson Hayes",
          email: "jackson.hayes@email.com",
          status: "Active",
          examsCompleted: 3,
          studentId: "STU2024005",
          course: "computer-science",
          year: "4th",
        },
        {
          id: "6",
          name: "Isabella Morgan",
          email: "isabella.morgan@email.com",
          status: "Active",
          examsCompleted: 2,
          studentId: "STU2024006",
          course: "physics",
          year: "2nd",
        },
      ]
      localStorage.setItem("students", JSON.stringify(defaultStudents))
      setStudents(defaultStudents)
    } else {
      setStudents(savedStudents)
    }
  }, [])

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (student.studentId && student.studentId.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Students</h1>
            <p className="text-slate-400">Manage your students and view their progress</p>
          </div>
          <Button asChild className="bg-blue-600 hover:bg-blue-700">
            <Link href="/students/add">
              <span className="mr-2">👤➕</span>
              Add Student
            </Link>
          </Button>
        </div>

        {/* Search */}
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400">🔍</span>
              <Input
                placeholder="Search students by name, email, or student ID..."
                className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Students List */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">All Students ({filteredStudents.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">NAME</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">STUDENT ID</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">EMAIL</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">STATUS</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                      <tr key={student.id} className="border-b border-slate-700/50">
                        <td className="py-4 px-4 text-white font-medium">{student.name}</td>
                        <td className="py-4 px-4 text-slate-300">{student.studentId || "N/A"}</td>
                        <td className="py-4 px-4 text-slate-300">{student.email}</td>
                        <td className="py-4 px-4">
                          <Badge
                            variant={student.status === "Active" ? "default" : "secondary"}
                            className={
                              student.status === "Active" ? "bg-green-600 text-white" : "bg-slate-600 text-white"
                            }
                          >
                            {student.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                            View Profile
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-8 px-4 text-center text-slate-400">
                        {searchTerm ? `No students found matching "${searchTerm}"` : "No students added yet"}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {students.length === 0 && (
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="py-12 text-center">
              <p className="text-slate-400 text-lg mb-4">No students added yet</p>
              <Button asChild className="bg-blue-600 hover:bg-blue-700">
                <Link href="/students/add">Add Your First Student</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
