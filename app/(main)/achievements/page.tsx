"use client"

import { BadgeShowcase } from "@/components/gamification/badge-showcase"
import { PointsDisplay } from "@/components/gamification/points-display"
import { StreakCounter } from "@/components/gamification/streak-counter"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Award, TrendingUp } from "lucide-react"
import { mockBadges } from "@/lib/mock-data"

export default function AchievementsPage() {
  const unlockedBadges = ["early-bird", "social-butterfly", "fitness-fanatic", "globe-trotter"]
  const userStats = {
    points: 2450,
    level: 8,
    nextLevelPoints: 3000,
  }

  return (
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Award className="w-8 h-8 text-purple-500" />
              <h1 className="text-4xl font-bold text-foreground">Achievements</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Track your progress and unlock new achievements
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <BadgeShowcase badges={mockBadges} unlockedBadges={unlockedBadges} />

              {/* Recent Achievements */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                    Recent Achievements
                  </GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                    <span className="text-2xl">🌍</span>
                    <div>
                      <p className="font-medium">Globe Trotter</p>
                      <p className="text-sm text-muted-foreground">Visited 5 countries</p>
                    </div>
                    <span className="ml-auto text-xs text-muted-foreground">2 days ago</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                    <span className="text-2xl">🦋</span>
                    <div>
                      <p className="font-medium">Social Butterfly</p>
                      <p className="text-sm text-muted-foreground">Made 50 connections</p>
                    </div>
                    <span className="ml-auto text-xs text-muted-foreground">1 week ago</span>
                  </div>
                </GlassCardContent>
              </GlassCard>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <PointsDisplay
                points={userStats.points}
                level={userStats.level}
                nextLevelPoints={userStats.nextLevelPoints}
              />

              <StreakCounter currentStreak={23} longestStreak={45} streakType="overall" />

              <StreakCounter currentStreak={12} longestStreak={28} streakType="workout" />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
