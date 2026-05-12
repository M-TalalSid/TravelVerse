"use client"

import { motion } from "framer-motion"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { Trophy, Star } from "lucide-react"

interface PointsDisplayProps {
  points: number
  level: number
  nextLevelPoints: number
}

export function PointsDisplay({ points, level, nextLevelPoints }: PointsDisplayProps) {
  const progress = (points % 1000) / 10 // Assuming 1000 points per level

  return (
    <GlassCard className="relative overflow-hidden">
      <GlassCardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <span className="text-lg font-semibold">Level {level}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-5 h-5 text-yellow-500" />
            <span className="font-bold text-xl">{points.toLocaleString()}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Progress to Level {level + 1}</span>
            <span>{nextLevelPoints - points} points to go</span>
          </div>
          <div className="w-full bg-muted/30 rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}
