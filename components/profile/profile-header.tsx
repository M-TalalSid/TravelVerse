"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { MapPin, LinkIcon, Calendar, UserPlus, MessageCircle, MoreHorizontal } from "lucide-react"
import type { User } from "@/lib/types"

interface ProfileHeaderProps {
  user: User
  isOwnProfile?: boolean
  isFollowing?: boolean
}

export function ProfileHeader({ user, isOwnProfile = false, isFollowing = false }: ProfileHeaderProps) {
  const [following, setFollowing] = useState(isFollowing)

  const handleFollow = () => {
    setFollowing(!following)
  }

  return (
    <GlassCard className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20" />

      <GlassCardContent className="relative p-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Avatar and basic info */}
          <div className="flex flex-col items-center md:items-start">
            <Avatar className="w-32 h-32 border-4 border-white/50 shadow-lg">
              <AvatarImage src={user.image || "/placeholder.svg"} alt={user.name} />
              <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-primary to-secondary text-white">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            {/* Level badge */}
            <Badge variant="secondary" className="mt-4 px-3 py-1 bg-background/80 text-primary font-semibold">
              Level {user.level}
            </Badge>
          </div>

          {/* Profile details */}
          <div className="flex-1 space-y-4">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-card-foreground">{user.name}</h1>
                <p className="text-muted-foreground mt-2 max-w-2xl">{user.bio}</p>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2">
                {isOwnProfile ? (
                  <Button variant="outline" className="bg-background/50">
                    Edit Profile
                  </Button>
                ) : (
                  <>
                    <Button onClick={handleFollow} className={following ? "bg-secondary" : ""}>
                      <UserPlus className="w-4 h-4 mr-2" />
                      {following ? "Following" : "Follow"}
                    </Button>
                    <Button variant="outline" className="bg-background/50">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    <Button variant="ghost" size="icon" className="bg-background/50">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Meta info */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              {user.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {user.location}
                </div>
              )}
              {user.website && (
                <div className="flex items-center gap-1">
                  <LinkIcon className="w-4 h-4" />
                  <a
                    href={user.website}
                    className="text-primary hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {user.website.replace("https://", "")}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Joined {user.joinedAt.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-6 pt-4 border-t border-white/20">
              <div className="text-center">
                <div className="text-2xl font-bold text-card-foreground">{user.posts || 0}</div>
                <div className="text-sm text-muted-foreground">Posts</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-card-foreground">{(user.followers || 0).toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Followers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-card-foreground">{(user.following || 0).toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Following</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-card-foreground">
                  {(user.totalPoints || 0).toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Points</div>
              </div>
            </div>
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}
