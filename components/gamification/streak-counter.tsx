"use client"

import { motion } from "framer-motion"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { Flame, Calendar } from "lucide-react"

interface StreakCounterProps {
  currentStreak: number
  longestStreak: number
  streakType: "workout" | "study" | "travel" | "overall"
}

export function StreakCounter({ currentStreak, longestStreak, streakType }: StreakCounterProps) {
  const getStreakColor = () => {
    if (currentStreak >= 30) return "text-red-500"
    if (currentStreak >= 14) return "text-orange-500"
    if (currentStreak >= 7) return "text-yellow-500"
    return "text-blue-500"
  }

  const getStreakEmoji = () => {
    switch (streakType) {
      case "workout":
        return "💪"
      case "study":
        return "📚"
      case "travel":
        return "✈️"
      default:
        return "🔥"
    }
  }

  return (
    <GlassCard className="relative overflow-hidden">
      <GlassCardContent className="p-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-center gap-2">
            <Flame className={`w-8 h-8 ${getStreakColor()}`} />
            <span className="text-2xl">{getStreakEmoji()}</span>
          </div>

          <div>
            <motion.div
              key={currentStreak}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`text-4xl font-bold ${getStreakColor()}`}
            >
              {currentStreak}
            </motion.div>
            <p className="text-muted-foreground capitalize">{streakType} Streak</p>
          </div>

          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>Best: {longestStreak} days</span>
            </div>
          </div>
        </motion.div>
      </GlassCardContent>
    </GlassCard>
  )
}
