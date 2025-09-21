import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HowItWorksPage() {
  const steps = [
    {
      number: "1",
      title: "Teacher Uploads Exam Paper",
      description: "Upload your exam in PDF format, along with the corresponding answer key and grading rubric.",
      image: "/teacher-uploading-exam-papers-to-computer.jpg",
    },
    {
      number: "2",
      title: "Students Submit Answers",
      description: "Students complete their exams and submit their answer sheets through our secure platform.",
      image: "/student-writing-exam-answers-on-paper.jpg",
    },
    {
      number: "3",
      title: "AI Auto-Grades Submissions",
      description:
        "Our advanced AI system automatically grades all submissions using your grading criteria and rubric.",
      image: "/futuristic-ai-brain-processing-data-with-blue-glow.jpg",
    },
    {
      number: "4",
      title: "Results are Published",
      description:
        "Graded results are instantly available to both teachers and students with detailed feedback and analytics.",
      image: "/professional-man-in-suit-reviewing-results-on-lapt.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navigation />

      <main className="container mx-auto px-6 pt-24 pb-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">How Grademate Works</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            A streamlined process that transforms exam grading using the power of AI
          </p>
        </div>

        <div className="space-y-24">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
            >
              <div className={`space-y-6 ${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold">
                    {step.number}
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold">{step.title}</h2>
                </div>
                <p className="text-lg text-slate-300 leading-relaxed">{step.description}</p>
              </div>

              <div className={`${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
                  <img
                    src={step.image || "/placeholder.svg"}
                    alt={step.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-slate-300 mb-8 max-w-lg mx-auto">
            Join thousands of educators who have revolutionized their grading process with Grademate.
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Link href="/signup">Start Grading Smarter</Link>
          </Button>
        </div>
      </main>

      <footer className="container mx-auto px-6 py-8 text-center text-slate-400 border-t border-slate-800">
        <p>© 2024 Grademate. All rights reserved.</p>
      </footer>
    </div>
  )
}
