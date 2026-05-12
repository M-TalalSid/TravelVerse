"use client"

import { motion } from "framer-motion"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Medal, Award, Crown } from "lucide-react"
import type { User } from "@/lib/types"

interface LeaderboardProps {
  users: User[]
  currentUserId?: string
  category?: "overall" | "fitness" | "travel" | "learning"
}

export function Leaderboard({ users, currentUserId, category = "overall" }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Trophy className="w-5 h-5 text-gray-400" />
      case 3:
        return <Medal className="w-5 h-5 text-amber-600" />
      default:
        return <Award className="w-4 h-4 text-muted-foreground" />
    }
  }

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "from-yellow-500/20 to-orange-500/20 border-yellow-500/30"
      case 2:
        return "from-gray-400/20 to-gray-500/20 border-gray-400/30"
      case 3:
        return "from-amber-600/20 to-amber-700/20 border-amber-600/30"
      default:
        return "from-muted/10 to-muted/20 border-muted/20"
    }
  }

  return (
    <GlassCard>
      <GlassCardHeader>
        <GlassCardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          {category === "overall"
            ? "Global Leaderboard"
            : `${category.charAt(0).toUpperCase() + category.slice(1)} Leaderboard`}
        </GlassCardTitle>
      </GlassCardHeader>
      <GlassCardContent className="space-y-3">
        {users.slice(0, 10).map((user, index) => {
          const rank = index + 1
          const isCurrentUser = user.id === currentUserId

          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                isCurrentUser
                  ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30"
                  : `bg-gradient-to-r ${getRankColor(rank)} border`
              }`}
            >
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  {getRankIcon(rank)}
                  <span className="font-bold text-sm">#{rank}</span>
                </div>
                <Avatar className="w-8 h-8">
                  <AvatarImage src={user.image || "/placeholder.svg"} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm truncate">{user.name}</p>
                  <p className="text-xs text-muted-foreground">Level {user.level}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-sm">{user.totalPoints.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </motion.div>
          )
        })}
      </GlassCardContent>
    </GlassCard>
  )
}
