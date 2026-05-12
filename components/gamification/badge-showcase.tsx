"use client"

import { motion } from "framer-motion"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import type { Badge } from "@/lib/types"
import { Award, Lock } from "lucide-react"

interface BadgeShowcaseProps {
  badges: Badge[]
  unlockedBadges: string[]
}

export function BadgeShowcase({ badges, unlockedBadges }: BadgeShowcaseProps) {
  return (
    <GlassCard>
      <GlassCardHeader>
        <GlassCardTitle className="flex items-center gap-2">
          <Award className="w-5 h-5 text-purple-500" />
          Achievements
        </GlassCardTitle>
      </GlassCardHeader>
      <GlassCardContent>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
          {badges.map((badge, index) => {
            const isUnlocked = unlockedBadges.includes(badge.id)
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-3 rounded-xl text-center transition-all duration-300 ${
                  isUnlocked
                    ? "bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30"
                    : "bg-muted/20 border border-muted/30"
                }`}
              >
                <div className={`text-2xl mb-2 ${isUnlocked ? "" : "grayscale opacity-50"}`}>{badge.icon}</div>
                <p className={`text-xs font-medium ${isUnlocked ? "text-foreground" : "text-muted-foreground"}`}>
                  {badge.name}
                </p>
                {!isUnlocked && <Lock className="w-3 h-3 absolute top-1 right-1 text-muted-foreground" />}
              </motion.div>
            )
          })}
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}
