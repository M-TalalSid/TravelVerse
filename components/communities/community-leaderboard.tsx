"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Trophy, Medal, Award, Crown } from "lucide-react"
import { mockUsers } from "@/lib/mock-data"

interface User {
  id: string
  name: string
  image?: string
  fitnessStreak?: number
  tripsCompleted?: number
  coursesCompleted?: number
  totalPoints: number
  level: number
}

interface CommunityLeaderboardProps {
  category: "fitness" | "travel" | "learning"
}

export function CommunityLeaderboard({ category }: CommunityLeaderboardProps) {
  // Mock leaderboard data based on category
  const getLeaderboardData = () => {
    return mockUsers
      .map((user, index) => ({
        ...user,
        rank: index + 1,
        score: Math.floor(Math.random() * 1000) + 500,
        categorySpecific: getCategorySpecificStat(user, category),
      }))
      .sort((a, b) => b.score - a.score)
  }

  const getCategorySpecificStat = (user: User, category: string) => {
    switch (category) {
      case "fitness":
        return `${user.fitnessStreak || 0} day streak`
      case "travel":
        return `${user.tripsCompleted || 0} trips`
      case "learning":
        return `${user.coursesCompleted || 0} courses`
      default:
        return `${user.totalPoints} points`
    }
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Medal className="w-5 h-5 text-gray-400" />
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />
      default:
        return (
          <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted-foreground">
            #{rank}
          </span>
        )
    }
  }

  const leaderboardData = getLeaderboardData()

  return (
    <GlassCard>
      <GlassCardHeader>
        <GlassCardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          Community Leaderboard
        </GlassCardTitle>
      </GlassCardHeader>
      <GlassCardContent className="space-y-4">
        {leaderboardData.slice(0, 10).map((user) => (
          <div
            key={user.id}
            className="flex items-center gap-4 p-3 rounded-xl bg-muted/20 hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-center justify-center w-8">{getRankIcon(user.rank)}</div>

            <Avatar className="w-12 h-12 border-2 border-white/50">
              <AvatarImage src={user.image || "/placeholder.svg"} alt={user.name} />
              <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <div className="font-semibold text-card-foreground truncate">{user.name}</div>
              <div className="text-sm text-muted-foreground">{user.categorySpecific}</div>
            </div>

            <div className="text-right">
              <div className="font-bold text-card-foreground">{user.score}</div>
              <div className="text-xs text-muted-foreground">points</div>
            </div>

            <Badge variant="secondary" className="ml-2">
              Level {user.level}
            </Badge>
          </div>
        ))}
      </GlassCardContent>
    </GlassCard>
  )
}
