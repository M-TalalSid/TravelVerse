"use client"

import dynamic from "next/dynamic"
import { AuthGuard } from "@/components/auth/auth-guard"
const WorkoutTracker = dynamic(() => import("@/components/fitness/workout-tracker").then(m => ({ default: m.WorkoutTracker })), { ssr: false })
const StreakTracker = dynamic(() => import("@/components/fitness/streak-tracker").then(m => ({ default: m.StreakTracker })), { ssr: false })
import { Button } from "@/components/ui/button"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Dumbbell, TrendingUp, Target, Users } from "lucide-react"

export default function FitnessPage() {
  return (
    <AuthGuard message="Sign in to track your workouts and fitness progress.">
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Dumbbell className="w-8 h-8 text-emerald-500" />
              <h1 className="text-4xl font-bold text-foreground">Fitness Hub</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Track your workouts, maintain your streak, and achieve your fitness goals with our comprehensive tools
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <WorkoutTracker />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-emerald-500" />
                    Quick Stats
                  </GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">This Week</span>
                    <span className="font-semibold">4 workouts</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Time</span>
                    <span className="font-semibold">6h 30m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Calories Burned</span>
                    <span className="font-semibold">2,340</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Current Streak</span>
                    <span className="font-semibold text-emerald-500">45 days</span>
                  </div>
                </GlassCardContent>
              </GlassCard>

              {/* Quick Actions */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle>Quick Actions</GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-3">
                  <Button className="w-full justify-start">
                    <Target className="w-4 h-4 mr-2" />
                    Set Weekly Goal
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-background/50">
                    <Users className="w-4 h-4 mr-2" />
                    Join Fitness Squad
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-background/50">
                    <TrendingUp className="w-4 h-4 mr-2" />
                    View Progress
                  </Button>
                </GlassCardContent>
              </GlassCard>
            </div>
          </div>

          {/* Streak Tracker */}
          <StreakTracker />
        </div>
      </main>
    </div>
    </AuthGuard>
  )
}
