import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navigation />

      <main className="container mx-auto px-6 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Hero Content */}
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Smart. Fast. Accurate. <span className="text-blue-400">Automated Exam Grading.</span>
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed max-w-lg">
              Revolutionize your grading process with Grademate. Our AI-powered system ensures precise and rapid
              assessment, saving you time and enhancing accuracy.
            </p>

            <div className="flex gap-4">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-slate-600 text-white hover:bg-slate-800 bg-transparent"
              >
                <Link href="/how-it-works">Learn More</Link>
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700">
              <img
                src="/professional-woman-with-laptop-in-modern-office-se.jpg"
                alt="Professional using Grademate for exam grading"
                className="w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="container mx-auto px-6 py-8 text-center text-slate-400 border-t border-slate-800 mt-20">
        <p>© 2024 Grademate. All rights reserved.</p>
      </footer>
    </div>
  )
}
