"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { UserPlus, Check, Settings, Share2, Bell } from "lucide-react"
import type { Community } from "@/lib/types"

interface CommunityHeaderProps {
  community: Community
  isAdmin?: boolean
}

export function CommunityHeader({ community, isAdmin = false }: CommunityHeaderProps) {
  const [isJoined, setIsJoined] = useState(community.isJoined)
  const [memberCount, setMemberCount] = useState(community.members)

  const handleJoin = () => {
    setIsJoined(!isJoined)
    setMemberCount((prev) => (isJoined ? prev - 1 : prev + 1))
  }

  const getCategoryColor = () => {
    switch (community.category) {
      case "fitness":
        return "from-emerald-500/20 to-emerald-600/10"
      case "travel":
        return "from-blue-500/20 to-blue-600/10"
      case "learning":
        return "from-purple-500/20 to-purple-600/10"
      default:
        return "from-primary/20 to-secondary/10"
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
    <GlassCard className="relative overflow-hidden">
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor()}`} />

      <GlassCardContent className="relative p-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Community Avatar and Info */}
          <div className="flex flex-col items-center md:items-start">
            <Avatar className="w-32 h-32 border-4 border-white/50 shadow-lg">
              <AvatarImage src={community.image || "/placeholder.svg"} alt={community.name} />
              <AvatarFallback className="text-4xl font-bold bg-gradient-to-br from-primary to-secondary text-white">
                {community.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <Badge className={`mt-4 px-4 py-2 ${getCategoryBadgeColor()}`}>
              {community.category.charAt(0).toUpperCase() + community.category.slice(1)}
            </Badge>
          </div>

          {/* Community Details */}
          <div className="flex-1 space-y-4">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h1 className="text-4xl font-bold text-card-foreground mb-2">{community.name}</h1>
                <p className="text-muted-foreground text-lg max-w-2xl">{community.description}</p>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2">
                {isAdmin ? (
                  <Button variant="outline" className="bg-background/50">
                    <Settings className="w-4 h-4 mr-2" />
                    Manage
                  </Button>
                ) : (
                  <Button
                    onClick={handleJoin}
                    className={isJoined ? "bg-secondary hover:bg-secondary/80" : ""}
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
                        Join Community
                      </>
                    )}
                  </Button>
                )}

                <Button variant="outline" className="bg-background/50">
                  <Bell className="w-4 h-4 mr-2" />
                  Notifications
                </Button>

                <Button variant="outline" className="bg-background/50">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4 border-t border-white/20">
              <div className="text-center">
                <div className="text-3xl font-bold text-card-foreground">{memberCount.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-card-foreground">1.2K</div>
                <div className="text-sm text-muted-foreground">Posts</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-card-foreground">89</div>
                <div className="text-sm text-muted-foreground">Active Today</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-card-foreground">4.8</div>
                <div className="text-sm text-muted-foreground">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}
