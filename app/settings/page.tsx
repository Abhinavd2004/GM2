"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useState } from "react"

export default function SettingsPage() {
  const [gradingScale, setGradingScale] = useState("standard-letter-grades")
  const [gradeThresholds, setGradeThresholds] = useState({
    aPlus: "90",
    bPlus: "85",
    cPlus: "70",
    dPlus: "60",
    f: "50",
  })
  const [gradePublication, setGradePublication] = useState("immediate")

  const handleThresholdChange = (grade: string, value: string) => {
    setGradeThresholds((prev) => ({
      ...prev,
      [grade]: value,
    }))
  }

  const handleSaveChanges = () => {
    // Save settings logic would go here
    console.log("Settings saved:", { gradingScale, gradeThresholds, gradePublication })
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Grade Settings</h1>
          <p className="text-slate-400">Configure your grading scale and assessment and dissemination to students.</p>
        </div>

        {/* Grading Scale */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">Grading Scale</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-slate-300">Select Grading Scale</Label>
              <Select value={gradingScale} onValueChange={setGradingScale}>
                <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 border-slate-600">
                  <SelectItem value="standard-letter-grades">Standard Letter Grades</SelectItem>
                  <SelectItem value="percentage-based">Percentage Based</SelectItem>
                  <SelectItem value="points-based">Points Based</SelectItem>
                  <SelectItem value="pass-fail">Pass/Fail</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Grade Thresholds */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">Grade Thresholds</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="space-y-2">
                <Label className="text-slate-300">A+</Label>
                <Input
                  value={gradeThresholds.aPlus}
                  onChange={(e) => handleThresholdChange("aPlus", e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="90"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">B+</Label>
                <Input
                  value={gradeThresholds.bPlus}
                  onChange={(e) => handleThresholdChange("bPlus", e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="85"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">C+</Label>
                <Input
                  value={gradeThresholds.cPlus}
                  onChange={(e) => handleThresholdChange("cPlus", e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="70"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">D+</Label>
                <Input
                  value={gradeThresholds.dPlus}
                  onChange={(e) => handleThresholdChange("dPlus", e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="60"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-slate-300">F</Label>
                <Input
                  value={gradeThresholds.f}
                  onChange={(e) => handleThresholdChange("f", e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                  placeholder="50"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Grade Publication */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white text-xl">Grade Publication</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={gradePublication} onValueChange={setGradePublication} className="space-y-4">
              <div className="flex items-center space-x-3 p-4 rounded-lg border border-slate-600 bg-slate-700/50">
                <RadioGroupItem value="immediate" id="immediate" className="border-slate-400" />
                <Label htmlFor="immediate" className="text-slate-300 cursor-pointer flex-1">
                  Publish grades immediately after grading
                </Label>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-lg border border-slate-600 bg-slate-700/50">
                <RadioGroupItem value="manual" id="manual" className="border-slate-400" />
                <Label htmlFor="manual" className="text-slate-300 cursor-pointer flex-1">
                  Publish grades after manual review
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSaveChanges} className="bg-blue-600 hover:bg-blue-700" size="lg">
            Save Changes
          </Button>
        </div>
      </div>
    </DashboardLayout>
  )
}
