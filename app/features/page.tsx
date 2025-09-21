import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Brain, Clock, Shield, BarChart3, FileText, Users, CheckCircle, Upload } from "lucide-react"
import Link from "next/link"

export default function FeaturesPage() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Grading",
      description: "Advanced machine learning algorithms ensure accurate and consistent evaluation of student work.",
      benefits: ["99.5% accuracy rate", "Consistent grading standards", "Handles multiple question types"],
    },
    {
      icon: Clock,
      title: "Lightning Fast",
      description:
        "Grade entire classes in minutes, not hours. Save valuable time for teaching and student interaction.",
      benefits: ["Grade 100+ papers in 10 minutes", "Instant result generation", "Real-time progress tracking"],
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Enterprise-grade security ensures your data and student information remain protected.",
      benefits: ["End-to-end encryption", "FERPA compliant", "Secure cloud storage"],
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description: "Comprehensive analytics help you understand class performance and identify learning gaps.",
      benefits: ["Performance trends", "Class comparisons", "Individual student insights"],
    },
    {
      icon: FileText,
      title: "Multiple Formats",
      description: "Support for various exam formats including multiple choice, short answer, and essay questions.",
      benefits: ["PDF, DOCX support", "Handwritten text recognition", "Mixed question types"],
    },
    {
      icon: Users,
      title: "Collaborative Tools",
      description: "Share results with students, parents, and administrators with customizable access controls.",
      benefits: ["Student portals", "Parent notifications", "Admin dashboards"],
    },
  ]

  const workflow = [
    {
      step: "1",
      title: "Upload Exam",
      description: "Upload your question paper and answer key",
      icon: Upload,
    },
    {
      step: "2",
      title: "Submit Answers",
      description: "Students submit their completed answer sheets",
      icon: FileText,
    },
    {
      step: "3",
      title: "AI Processing",
      description: "Our AI grades all submissions automatically",
      icon: Brain,
    },
    {
      step: "4",
      title: "Review & Publish",
      description: "Review results and publish to students",
      icon: CheckCircle,
    },
  ]

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navigation />

      <main className="container mx-auto px-6 pt-24 pb-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Powerful Features</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Discover how Grademate's advanced features can transform your grading process and enhance your teaching
            experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-400" />
                </div>
                <CardTitle className="text-white text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-300">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-400">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* How It Works */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-slate-300 max-w-2xl mx-auto">Get started with Grademate in four simple steps</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflow.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center border-2 border-slate-600">
                    <span className="text-sm font-bold text-blue-400">{step.step}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Stats */}
        <Card className="bg-slate-800 border-slate-700 mb-20">
          <CardContent className="p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Proven Results</h2>
              <p className="text-slate-300">See how Grademate is making a difference</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">95%</div>
                <div className="text-slate-300">Time Saved</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-2">99.5%</div>
                <div className="text-slate-300">Accuracy Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-400 mb-2">10k+</div>
                <div className="text-slate-300">Exams Graded</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-400 mb-2">500+</div>
                <div className="text-slate-300">Happy Educators</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Transform Your Grading?</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of educators who have already revolutionized their grading process with Grademate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/signup">Get Started Free</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
            >
              <Link href="/how-it-works">See Demo</Link>
            </Button>
          </div>
        </div>
      </main>

      <footer className="container mx-auto px-6 py-8 text-center text-slate-400 border-t border-slate-800">
        <p>© 2024 Grademate. All rights reserved.</p>
      </footer>
    </div>
  )
}
