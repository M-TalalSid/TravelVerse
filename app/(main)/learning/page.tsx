"use client"

import dynamic from "next/dynamic"
import { AuthGuard } from "@/components/auth/auth-guard"
const StudyTracker = dynamic(() => import("@/components/learning/study-tracker").then(m => ({ default: m.StudyTracker })), { ssr: false })
const AITutor = dynamic(() => import("@/components/learning/ai-tutor").then(m => ({ default: m.AITutor })), { ssr: false })
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { GraduationCap, Brain } from "lucide-react"

export default function LearningPage() {
  return (
    <AuthGuard message="Sign in to access your study tools and AI tutor.">
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-4">
              <GraduationCap className="w-8 h-8 text-purple-500" />
              <h1 className="text-4xl font-bold text-foreground">Learning Hub</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Track your study sessions, get AI-powered help, and collaborate with fellow learners
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <StudyTracker />
              <AITutor />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Learning Stats */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-purple-500" />
                    Learning Stats
                  </GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Study Hours</span>
                    <span className="font-semibold">127h</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Courses Completed</span>
                    <span className="font-semibold">8</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Study Streak</span>
                    <span className="font-semibold text-purple-500">23 days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Knowledge Points</span>
                    <span className="font-semibold">2,450</span>
                  </div>
                </GlassCardContent>
              </GlassCard>

              {/* Quick Actions */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle>Quick Actions</GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-3">
                  <Button variant="ghost" className="w-full p-3 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-500 font-medium">
                    Start Study Session
                  </Button>
                  <Button variant="ghost" className="w-full p-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 font-medium">
                    Join Study Group
                  </Button>
                  <Button variant="ghost" className="w-full p-3 rounded-xl bg-green-500/10 hover:bg-green-500/20 text-green-500 font-medium">
                    Create Flashcards
                  </Button>
                </GlassCardContent>
              </GlassCard>

              {/* Recent Activity */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle>Recent Activity</GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-3">
                  <div className="text-sm">
                    <p className="font-medium">Completed: React Hooks</p>
                    <p className="text-muted-foreground">2 hours ago</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Joined: JavaScript Study Group</p>
                    <p className="text-muted-foreground">1 day ago</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Created: CSS Flexbox Notes</p>
                    <p className="text-muted-foreground">3 days ago</p>
                  </div>
                </GlassCardContent>
              </GlassCard>
            </div>
          </div>
        </div>
      </main>
    </div>
    </AuthGuard>
  )
}
