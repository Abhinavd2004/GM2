import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Zap, Target, Users, Award, Clock } from "lucide-react"

export default function AboutPage() {
  const features = [
    {
      icon: Target,
      title: "Accuracy",
      description: "Our AI algorithms are trained on vast datasets to ensure precise and consistent grading",
    },
    {
      icon: Zap,
      title: "Speed",
      description: "Experience rapid grading with our automated system, saving you valuable time",
    },
    {
      icon: Shield,
      title: "Security",
      description: "We employ robust security measures to protect your data and maintain confidentiality",
    },
  ]

  const stats = [
    { number: "10,000+", label: "Exams Graded" },
    { number: "500+", label: "Educators" },
    { number: "50,000+", label: "Students" },
    { number: "99.9%", label: "Uptime" },
  ]

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navigation />

      <main className="container mx-auto px-6 pt-24 pb-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">About Grademate</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            At Grademate, we're on a mission to revolutionize exam evaluation using the power of artificial
            intelligence. Our goal is to provide educators with a reliable, efficient, and secure platform that
            streamlines the grading process, allowing them to focus on what truly matters: teaching and student success.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">{stat.number}</div>
              <div className="text-slate-300">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-slate-300 max-w-2xl mx-auto">
              We are committed to providing a grading solution that is not only efficient but also trustworthy and
              secure.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-slate-800 border-slate-700 text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <feature.icon className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Mission Section */}
        <Card className="bg-slate-800 border-slate-700 mb-20">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed">
              To empower educators worldwide with cutting-edge AI technology that transforms the traditional grading
              process. We believe that by automating routine assessment tasks, we can free up valuable time for teachers
              to focus on personalized instruction, student engagement, and educational innovation.
            </p>
          </CardContent>
        </Card>

        {/* Values Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Student-Centered</h3>
              <p className="text-slate-300 text-sm">
                Every feature we build is designed with student success and fair assessment in mind.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Excellence</h3>
              <p className="text-slate-300 text-sm">
                We strive for the highest standards in accuracy, reliability, and user experience.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">Innovation</h3>
              <p className="text-slate-300 text-sm">
                We continuously evolve our technology to meet the changing needs of modern education.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Team Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Built by Educators, for Educators</h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Our team combines decades of educational experience with cutting-edge AI expertise. We understand the
            challenges educators face because we've been there ourselves. This unique perspective drives us to create
            solutions that truly make a difference in the classroom.
          </p>
        </div>
      </main>

      <footer className="container mx-auto px-6 py-8 text-center text-slate-400 border-t border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2024 Grademate. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
