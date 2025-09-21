"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { StudentLayout } from "@/components/student-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { useState } from "react"

export default function StudentProfilePage() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)

  const [profileData, setProfileData] = useState({
    name: user?.name || "Alex Johnson",
    email: user?.email || "alex.johnson@email.com",
    studentId: "ST2024001",
    phone: "+1 (555) 123-4567",
    dateOfBirth: "1998-05-15",
    address: "123 University Ave, College Town, CT 06511",
    major: "Computer Science",
    year: "Junior",
    enrollmentDate: "September 2022",
    emergencyContact: "Jane Johnson - +1 (555) 987-6543",
  })

  const academicInfo = {
    currentGPA: 3.7,
    totalCredits: 90,
    completedCourses: 24,
    currentCourses: 5,
  }

  const handleSave = () => {
    setIsEditing(false)
    // Show success message
  }

  const handleCancel = () => {
    setIsEditing(false)
    // Reset form data if needed
  }

  return (
    <ProtectedRoute requiredRole="student">
      <StudentLayout>
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">My Profile</h1>
              <p className="text-slate-400">Manage your personal information and academic details</p>
            </div>
            {!isEditing ? (
              <Button onClick={() => setIsEditing(true)} className="bg-blue-600 hover:bg-blue-700">
                <span className="mr-2">✏️</span>
                Edit Profile
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
                  <span className="mr-2">💾</span>
                  Save Changes
                </Button>
                <Button
                  onClick={handleCancel}
                  variant="outline"
                  className="border-slate-600 text-slate-300 hover:text-white bg-transparent"
                >
                  Cancel
                </Button>
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Profile Picture & Basic Info */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white text-xl">Profile Picture</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-4xl">
                    {profileData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </span>
                </div>
                <h3 className="text-white font-semibold text-lg">{profileData.name}</h3>
                <p className="text-slate-400">{profileData.studentId}</p>
                <Badge className="mt-2 bg-blue-600 text-white">{profileData.year}</Badge>
                {isEditing && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4 border-slate-600 text-slate-300 hover:text-white bg-transparent"
                  >
                    <span className="mr-2">📷</span>
                    Change Photo
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card className="bg-slate-800 border-slate-700 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-white text-xl">Personal Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-slate-300">
                      Full Name
                    </Label>
                    {isEditing ? (
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    ) : (
                      <p className="text-white p-2">{profileData.name}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-300">
                      Email Address
                    </Label>
                    {isEditing ? (
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    ) : (
                      <p className="text-white p-2">{profileData.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-300">
                      Phone Number
                    </Label>
                    {isEditing ? (
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    ) : (
                      <p className="text-white p-2">{profileData.phone}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dob" className="text-slate-300">
                      Date of Birth
                    </Label>
                    {isEditing ? (
                      <Input
                        id="dob"
                        type="date"
                        value={profileData.dateOfBirth}
                        onChange={(e) => setProfileData({ ...profileData, dateOfBirth: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    ) : (
                      <p className="text-white p-2">{new Date(profileData.dateOfBirth).toLocaleDateString()}</p>
                    )}
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address" className="text-slate-300">
                      Address
                    </Label>
                    {isEditing ? (
                      <Input
                        id="address"
                        value={profileData.address}
                        onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    ) : (
                      <p className="text-white p-2">{profileData.address}</p>
                    )}
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="emergency" className="text-slate-300">
                      Emergency Contact
                    </Label>
                    {isEditing ? (
                      <Input
                        id="emergency"
                        value={profileData.emergencyContact}
                        onChange={(e) => setProfileData({ ...profileData, emergencyContact: e.target.value })}
                        className="bg-slate-700 border-slate-600 text-white"
                      />
                    ) : (
                      <p className="text-white p-2">{profileData.emergencyContact}</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Academic Information */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white text-xl">Academic Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <Label className="text-slate-300">Student ID</Label>
                  <p className="text-white font-medium">{profileData.studentId}</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Major</Label>
                  <p className="text-white font-medium">{profileData.major}</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Academic Year</Label>
                  <p className="text-white font-medium">{profileData.year}</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Enrollment Date</Label>
                  <p className="text-white font-medium">{profileData.enrollmentDate}</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Current GPA</Label>
                  <p className="text-white font-medium text-lg">{academicInfo.currentGPA}</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Total Credits</Label>
                  <p className="text-white font-medium">{academicInfo.totalCredits}</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Completed Courses</Label>
                  <p className="text-white font-medium">{academicInfo.completedCourses}</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-slate-300">Current Courses</Label>
                  <p className="text-white font-medium">{academicInfo.currentCourses}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </StudentLayout>
    </ProtectedRoute>
  )
}
