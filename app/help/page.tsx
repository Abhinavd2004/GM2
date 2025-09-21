import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BookOpen, MessageCircle, Mail, Phone } from "lucide-react"

export default function HelpPage() {
  const faqs = [
    {
      question: "How do I upload an exam for grading?",
      answer:
        "Go to your Dashboard and use the Upload Exam section. You'll need to provide the exam title, question paper (PDF), and answer scripts (ZIP file).",
    },
    {
      question: "How long does the AI grading process take?",
      answer:
        "Grading time depends on the number of submissions and complexity. Typically, it takes 5-15 minutes for a class of 30 students.",
    },
    {
      question: "Can I modify grades after AI grading?",
      answer: "Yes, you can review and adjust any grades before publishing results to students.",
    },
    {
      question: "What file formats are supported?",
      answer:
        "We support PDF and DOCX for question papers, and ZIP files containing student answer sheets in PDF format.",
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Help & Support</h1>
          <p className="text-slate-400">Find answers to common questions and get support</p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6 text-center">
              <BookOpen className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Documentation</h3>
              <p className="text-slate-400 text-sm mb-4">Comprehensive guides and tutorials</p>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:text-white bg-transparent">
                View Docs
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6 text-center">
              <MessageCircle className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Live Chat</h3>
              <p className="text-slate-400 text-sm mb-4">Get instant help from our support team</p>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:text-white bg-transparent">
                Start Chat
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6 text-center">
              <Mail className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Email Support</h3>
              <p className="text-slate-400 text-sm mb-4">Send us a detailed message</p>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:text-white bg-transparent">
                Send Email
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-6">
            <div className="max-w-md mx-auto">
              <Input
                placeholder="Search help articles..."
                className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
              />
            </div>
          </CardContent>
        </Card>

        {/* FAQs */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-slate-700 pb-4 last:border-b-0">
                <h3 className="text-white font-medium mb-2">{faq.question}</h3>
                <p className="text-slate-400">{faq.answer}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-400" />
              <span className="text-slate-300">support@grademate.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-400" />
              <span className="text-slate-300">+1 (555) 123-4567</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
