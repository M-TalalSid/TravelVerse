"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { BookOpen, Clock, Target, Brain, Play, Pause, RotateCcw, CheckCircle } from "lucide-react"

export function StudyTracker() {
  const [isStudying, setIsStudying] = useState(false)
  const [studyTime, setStudyTime] = useState(0)
  const [sessionData, setSessionData] = useState({
    subject: "",
    topic: "",
    difficulty: 3,
    notes: "",
  })

  // Mock study stats
  const weeklyGoal = 20 // hours
  const weeklyProgress = 14.5
  const todayGoal = 2 // hours
  const todayProgress = 1.5

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }

  const startStudying = () => {
    setIsStudying(true)
    // In a real app, you'd use setInterval here
  }

  const pauseStudying = () => {
    setIsStudying(false)
  }

  const resetTimer = () => {
    setIsStudying(false)
    setStudyTime(0)
  }

  const completeSession = () => {
    // In a real app, you'd save to your database
    // TODO: Implement API call to save study session
    alert("Study session completed! Great job on your learning journey!")
    resetTimer()
  }

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
    if (difficulty <= 3) return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
    return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
  }

  const getDifficultyLabel = (difficulty: number) => {
    if (difficulty <= 2) return "Easy"
    if (difficulty <= 3) return "Medium"
    return "Hard"
  }

  return (
    <div className="space-y-6">
      {/* Study Timer */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-500" />
            Study Session
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent className="space-y-6">
          <div className="text-center">
            <div className="text-6xl font-bold text-card-foreground mb-4">{formatTime(studyTime)}</div>
            <div className="flex justify-center gap-4">
              <Button
                onClick={isStudying ? pauseStudying : startStudying}
                size="lg"
                className="px-8"
                disabled={!sessionData.subject || !sessionData.topic}
              >
                {isStudying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                {isStudying ? "Pause" : "Start"}
              </Button>
              <Button onClick={resetTimer} variant="outline" size="lg" className="bg-background/50">
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset
              </Button>
              {studyTime > 0 && (
                <Button onClick={completeSession} variant="secondary" size="lg">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Complete
                </Button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="e.g., Mathematics"
                value={sessionData.subject}
                onChange={(e) => setSessionData({ ...sessionData, subject: e.target.value })}
                className="bg-background/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>
              <Input
                id="topic"
                placeholder="e.g., Calculus derivatives"
                value={sessionData.topic}
                onChange={(e) => setSessionData({ ...sessionData, topic: e.target.value })}
                className="bg-background/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Difficulty Level</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((level) => (
                <Button
                  key={level}
                  variant={sessionData.difficulty === level ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSessionData({ ...sessionData, difficulty: level })}
                  className={sessionData.difficulty !== level ? "bg-background/50" : ""}
                >
                  {level}
                </Button>
              ))}
            </div>
            <Badge className={getDifficultyColor(sessionData.difficulty)}>
              {getDifficultyLabel(sessionData.difficulty)}
            </Badge>
          </div>
        </GlassCardContent>
      </GlassCard>

      {/* Study Goals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Today's Goal
            </GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm font-medium">
                {todayProgress}h / {todayGoal}h
              </span>
            </div>
            <Progress value={(todayProgress / todayGoal) * 100} className="h-3" />
            <div className="text-center">
              <Badge variant={todayProgress >= todayGoal ? "default" : "secondary"}>
                {todayProgress >= todayGoal ? "Goal Achieved!" : `${(todayGoal - todayProgress).toFixed(1)}h remaining`}
              </Badge>
            </div>
          </GlassCardContent>
        </GlassCard>

        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Weekly Goal
            </GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm font-medium">
                {weeklyProgress}h / {weeklyGoal}h
              </span>
            </div>
            <Progress value={(weeklyProgress / weeklyGoal) * 100} className="h-3" />
            <div className="text-center">
              <Badge variant={weeklyProgress >= weeklyGoal ? "default" : "secondary"}>
                {weeklyProgress >= weeklyGoal
                  ? "Goal Achieved!"
                  : `${(weeklyGoal - weeklyProgress).toFixed(1)}h remaining`}
              </Badge>
            </div>
          </GlassCardContent>
        </GlassCard>
      </div>

      {/* Session Notes */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            Session Notes
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <Textarea
            placeholder="What did you learn today? Any key insights or questions?"
            value={sessionData.notes}
            onChange={(e) => setSessionData({ ...sessionData, notes: e.target.value })}
            className="min-h-24 bg-background/50"
          />
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}
