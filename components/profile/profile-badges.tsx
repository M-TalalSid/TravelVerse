"use client"

import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Award } from "lucide-react"
import type { Badge as BadgeType } from "@/lib/types"

interface ProfileBadgesProps {
  badges: BadgeType[]
}

export function ProfileBadges({ badges }: ProfileBadgesProps) {
  return (
    <GlassCard>
      <GlassCardHeader>
        <GlassCardTitle className="flex items-center gap-2">
          <Award className="w-5 h-5 text-yellow-500" />
          Achievements ({badges.length})
        </GlassCardTitle>
      </GlassCardHeader>
      <GlassCardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-center gap-3 p-4 rounded-xl bg-muted/30 hover:bg-muted/40 transition-colors"
            >
              <div className="text-2xl">{badge.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-card-foreground truncate">{badge.name}</div>
                <div className="text-xs text-muted-foreground truncate">{badge.description}</div>
                {badge.unlockedAt && <div className="text-xs text-muted-foreground mt-1">{badge.unlockedAt.toLocaleDateString()}</div>}
              </div>
            </div>
          ))}
        </div>

        {badges.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Award className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No badges earned yet</p>
            <p className="text-sm">Complete activities to unlock achievements!</p>
          </div>
        )}
      </GlassCardContent>
    </GlassCard>
  )
}
