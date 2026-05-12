"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { MapPin, UserPlus, MessageCircle } from "lucide-react"
import type { User } from "@/lib/types"

interface UserCardProps {
  user: User
  isFollowing?: boolean
}

export function UserCard({ user, isFollowing = false }: UserCardProps) {
  const [following, setFollowing] = useState(isFollowing)

  const handleFollow = () => {
    setFollowing(!following)
  }

  return (
    <GlassCard hover className="h-full">
      <GlassCardContent className="p-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <Link href={`/profile/${user.id}`}>
            <Avatar className="w-20 h-20 border-2 border-white/50">
              <AvatarImage src={user.image || "/placeholder.svg"} alt={user.name} />
              <AvatarFallback className="text-lg font-bold bg-gradient-to-br from-primary to-secondary text-white">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
          </Link>

          <div className="space-y-2">
            <Link href={`/profile/${user.id}`}>
              <h3 className="font-semibold text-card-foreground hover:text-primary transition-colors">{user.name}</h3>
            </Link>

            {user.location && (
              <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                <MapPin className="w-3 h-3" />
                {user.location}
              </div>
            )}

            <p className="text-sm text-muted-foreground line-clamp-2">{user.bio}</p>
          </div>

          <div className="flex gap-4 text-sm">
            <div className="text-center">
              <div className="font-semibold text-card-foreground">{user.followers}</div>
              <div className="text-muted-foreground">Followers</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-card-foreground">{user.posts}</div>
              <div className="text-muted-foreground">Posts</div>
            </div>
          </div>

          <Badge variant="secondary" className="px-3 py-1">
            Level {user.level}
          </Badge>

          <div className="flex gap-2 w-full">
            <Button size="sm" onClick={handleFollow} className={`flex-1 ${following ? "bg-secondary" : ""}`}>
              <UserPlus className="w-4 h-4 mr-1" />
              {following ? "Following" : "Follow"}
            </Button>
            <Button variant="outline" size="sm" className="bg-background/50">
              <MessageCircle className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}
