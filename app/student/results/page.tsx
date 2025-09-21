import { StudentLayout } from "@/components/student-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Download, Eye } from "lucide-react"
import Link from "next/link"

export default function StudentResultsPage() {
  const results = [
    {
      id: 1,
      title: "Midterm Exam",
      course: "Introduction to Computer Science",
      grade: "A",
      score: 92,
      totalScore: 100,
      date: "Oct 26, 2024",
      status: "Published",
    },
    {
      id: 2,
      title: "Quiz 2",
      course: "Data Structures",
      grade: "B+",
      score: 87,
      totalScore: 100,
      date: "Oct 20, 2024",
      status: "Published",
    },
    {
      id: 3,
      title: "Assignment 3",
      course: "Algorithms",
      grade: "A-",
      score: 89,
      totalScore: 100,
      date: "Oct 15, 2024",
      status: "Published",
    },
    {
      id: 4,
      title: "Final Project",
      course: "Web Development",
      grade: "A+",
      score: 98,
      totalScore: 100,
      date: "Oct 10, 2024",
      status: "Published",
    },
  ]

  return (
    <StudentLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Results</h1>
          <p className="text-slate-400">View all your exam results and grades</p>
        </div>

        {/* Search */}
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <Input
                placeholder="Search results..."
                className="pl-10 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              />
            </div>
          </CardContent>
        </Card>

        {/* Results List */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">All Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">EXAM</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">COURSE</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">GRADE</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">SCORE</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">DATE</th>
                    <th className="text-left py-3 px-4 text-slate-300 font-medium">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result) => (
                    <tr key={result.id} className="border-b border-slate-700/50">
                      <td className="py-4 px-4 text-white font-medium">{result.title}</td>
                      <td className="py-4 px-4 text-slate-300">{result.course}</td>
                      <td className="py-4 px-4">
                        <Badge
                          className={
                            result.grade.startsWith("A")
                              ? "bg-green-600 text-white"
                              : result.grade.startsWith("B")
                                ? "bg-blue-600 text-white"
                                : "bg-orange-600 text-white"
                          }
                        >
                          {result.grade}
                        </Badge>
                      </td>
                      <td className="py-4 px-4 text-slate-300">
                        {result.score}/{result.totalScore}
                      </td>
                      <td className="py-4 px-4 text-slate-300">{result.date}</td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <Button asChild variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                            <Link href={`/student/results/${result.id}`}>
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Link>
                          </Button>
                          <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-300">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </StudentLayout>
  )
}
