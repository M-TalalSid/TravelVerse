"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Users, TrendingUp, UserPlus, Check } from "lucide-react"
import type { Community } from "@/lib/types"

interface CommunityCardProps {
  community: Community
}

export function CommunityCard({ community }: CommunityCardProps) {
  const [isJoined, setIsJoined] = useState(community.isJoined)
  const [memberCount, setMemberCount] = useState(community.members)

  const handleJoin = () => {
    setIsJoined(!isJoined)
    setMemberCount((prev) => (isJoined ? prev - 1 : prev + 1))
  }

  const getCategoryColor = () => {
    switch (community.category) {
      case "fitness":
        return "border-l-emerald-500"
      case "travel":
        return "border-l-blue-500"
      case "learning":
        return "border-l-purple-500"
      default:
        return "border-l-primary"
    }
  }

  const getCategoryBadgeColor = () => {
    switch (community.category) {
      case "fitness":
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
      case "travel":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
      case "learning":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300"
      default:
        return "bg-primary/10 text-primary"
    }
  }

  return (
    <GlassCard hover className={`border-l-4 ${getCategoryColor()} h-full`}>
      <GlassCardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-16 h-16 border-2 border-white/50">
              <AvatarImage src={community.image || "/placeholder.svg"} alt={community.name} />
              <AvatarFallback className="text-2xl">
                {community.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <Link href={`/communities/${community.id}`}>
                <GlassCardTitle className="hover:text-primary transition-colors cursor-pointer">
                  {community.name}
                </GlassCardTitle>
              </Link>
              <Badge className={`mt-2 ${getCategoryBadgeColor()}`}>
                {community.category.charAt(0).toUpperCase() + community.category.slice(1)}
              </Badge>
            </div>
          </div>
        </div>
      </GlassCardHeader>

      <GlassCardContent className="space-y-4">
        <p className="text-muted-foreground text-sm leading-relaxed">{community.description}</p>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{memberCount.toLocaleString()} members</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <TrendingUp className="w-4 h-4" />
              <span>Active</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t border-white/20">
          <Button
            onClick={handleJoin}
            className={`flex-1 ${isJoined ? "bg-secondary hover:bg-secondary/80" : ""}`}
            variant={isJoined ? "secondary" : "default"}
          >
            {isJoined ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Joined
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4 mr-2" />
                Join
              </>
            )}
          </Button>

          <Button variant="outline" className="bg-background/50" asChild>
            <Link href={`/communities/${community.id}`}>View</Link>
          </Button>
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}
