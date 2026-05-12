"use client"

import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Dumbbell, Plane, GraduationCap, Trophy, Flame, Target } from "lucide-react"
import type { User } from "@/lib/types"

interface ProfileStatsProps {
  user: User
}

export function ProfileStats({ user }: ProfileStatsProps) {
  const nextLevelPoints = (user.level + 1) * 500
  const currentLevelPoints = user.level * 500
  const progressToNextLevel = ((user.totalPoints - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Level Progress */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            Level Progress
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Level {user.level}</span>
            <span className="text-sm text-muted-foreground">Level {user.level + 1}</span>
          </div>
          <Progress value={progressToNextLevel} className="h-2" />
          <div className="text-center">
            <div className="text-2xl font-bold text-card-foreground">{user.totalPoints}</div>
            <div className="text-sm text-muted-foreground">Total Points</div>
          </div>
        </GlassCardContent>
      </GlassCard>

      {/* Fitness Stats */}
      {user.fitnessStreak && (
        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle className="flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-emerald-500" />
              Fitness Journey
            </GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="text-sm text-muted-foreground">Current Streak</span>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-card-foreground">{user.fitnessStreak}</div>
              <div className="text-sm text-muted-foreground">Days</div>
            </div>
            <Badge variant="secondary" className="w-full justify-center">
              <Target className="w-4 h-4 mr-1" />
              On Fire!
            </Badge>
          </GlassCardContent>
        </GlassCard>
      )}

      {/* Travel Stats */}
      {user.tripsCompleted && (
        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle className="flex items-center gap-2">
              <Plane className="w-5 h-5 text-blue-500" />
              Travel Adventures
            </GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-card-foreground">{user.tripsCompleted}</div>
              <div className="text-sm text-muted-foreground">Trips Completed</div>
            </div>
            <Badge variant="secondary" className="w-full justify-center">
              Explorer
            </Badge>
          </GlassCardContent>
        </GlassCard>
      )}

      {/* Learning Stats */}
      {user.coursesCompleted && (
        <GlassCard>
          <GlassCardHeader>
            <GlassCardTitle className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-purple-500" />
              Learning Progress
            </GlassCardTitle>
          </GlassCardHeader>
          <GlassCardContent className="space-y-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-card-foreground">{user.coursesCompleted}</div>
              <div className="text-sm text-muted-foreground">Courses Completed</div>
            </div>
            <Badge variant="secondary" className="w-full justify-center">
              Knowledge Seeker
            </Badge>
          </GlassCardContent>
        </GlassCard>
      )}
    </div>
  )
}
