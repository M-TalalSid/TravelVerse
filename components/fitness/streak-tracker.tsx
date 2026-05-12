"use client"

import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Flame, Target, Calendar, Trophy, TrendingUp } from "lucide-react"

export function StreakTracker() {
  const currentStreak = 45
  const longestStreak = 67
  const weeklyGoal = 5
  const weeklyProgress = 4
  const monthlyGoal = 20
  const monthlyProgress = 18

  // Mock calendar data for the last 30 days
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (29 - i))
    return {
      date,
      hasWorkout: Math.random() > 0.3, // 70% chance of workout
    }
  })

  return (
    <div className="space-y-6">
      {/* Streak Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard>
          <GlassCardContent className="p-6 text-center">
            <Flame className="w-12 h-12 mx-auto mb-4 text-orange-500" />
            <div className="text-3xl font-bold text-card-foreground mb-2">{currentStreak}</div>
            <div className="text-sm text-muted-foreground">Current Streak</div>
            <Badge className="mt-2 bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">
              On Fire!
            </Badge>
          </GlassCardContent>
        </GlassCard>

        <GlassCard>
          <GlassCardContent className="p-6 text-center">
            <Trophy className="w-12 h-12 mx-auto mb-4 text-yellow-500" />
            <div className="text-3xl font-bold text-card-foreground mb-2">{longestStreak}</div>
            <div className="text-sm text-muted-foreground">Longest Streak</div>
            <Badge variant="secondary" className="mt-2">
              Personal Best
            </Badge>
          </GlassCardContent>
        </GlassCard>

        <GlassCard>
          <GlassCardContent className="p-6 text-center">
            <TrendingUp className="w-12 h-12 mx-auto mb-4 text-emerald-500" />
            <div className="text-3xl font-bold text-card-foreground mb-2">89%</div>
            <div className="text-sm text-muted-foreground">Consistency Rate</div>
            <Badge className="mt-2 bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
              Excellent
            </Badge>
          </GlassCardContent>
        </GlassCard>
      </div>

      {/* Goals Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Weekly Goal
            </GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm font-medium">
                {weeklyProgress}/{weeklyGoal} workouts
              </span>
            </div>
            <Progress value={(weeklyProgress / weeklyGoal) * 100} className="h-3" />
            <div className="text-center">
              <Badge variant={weeklyProgress >= weeklyGoal ? "default" : "secondary"}>
                {weeklyProgress >= weeklyGoal ? "Goal Achieved!" : `${weeklyGoal - weeklyProgress} more to go`}
              </Badge>
            </div>
          </GlassCardContent>
        </GlassCard>

        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Monthly Goal
            </GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Progress</span>
              <span className="text-sm font-medium">
                {monthlyProgress}/{monthlyGoal} workouts
              </span>
            </div>
            <Progress value={(monthlyProgress / monthlyGoal) * 100} className="h-3" />
            <div className="text-center">
              <Badge variant={monthlyProgress >= monthlyGoal ? "default" : "secondary"}>
                {monthlyProgress >= monthlyGoal ? "Goal Achieved!" : `${monthlyGoal - monthlyProgress} more to go`}
              </Badge>
            </div>
          </GlassCardContent>
        </GlassCard>
      </div>

      {/* Activity Calendar */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle>Activity Calendar (Last 30 Days)</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="grid grid-cols-10 gap-2">
            {last30Days.map((day, index) => (
              <div
                key={index}
                className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium ${
                  day.hasWorkout ? "bg-emerald-500 text-white" : "bg-muted/20 text-muted-foreground"
                }`}
                title={`${day.date.toLocaleDateString()} - ${day.hasWorkout ? "Workout completed" : "Rest day"}`}
              >
                {day.date.getDate()}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-muted/20"></div>
              <span>Rest day</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-emerald-500"></div>
              <span>Workout completed</span>
            </div>
          </div>
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}
