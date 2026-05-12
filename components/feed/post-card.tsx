"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { Heart, MessageCircle, Share2, MoreHorizontal, Bookmark, Dumbbell, Plane, GraduationCap } from "lucide-react"
import type { Post } from "@/lib/types"

interface PostCardProps {
  post: Post
}

// Simple time ago formatter without external dependencies
function formatTimeAgo(date: Date | string): string {
  const dateObj = typeof date === "string" ? new Date(date) : date
  const now = new Date()
  const seconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000)

  if (seconds < 60) return "just now"
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`
  
  return dateObj.toLocaleDateString()
}

export function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [likesCount, setLikesCount] = useState(post.likes)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1))
  }

  const getPostTypeIcon = () => {
    switch (post.type) {
      case "workout":
        return <Dumbbell className="w-4 h-4 text-emerald-500" />
      case "trip":
        return <Plane className="w-4 h-4 text-blue-500" />
      case "study":
        return <GraduationCap className="w-4 h-4 text-purple-500" />
      default:
        return null
    }
  }

  const getPostTypeColor = () => {
    switch (post.type) {
      case "workout":
        return "border-l-emerald-500"
      case "trip":
        return "border-l-blue-500"
      case "study":
        return "border-l-purple-500"
      default:
        return "border-l-primary"
    }
  }

  return (
    <GlassCard hover className={`border-l-4 ${getPostTypeColor()}`}>
      <GlassCardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <Link href={`/profile/${post.user.id}`}>
              <Avatar className="w-12 h-12 border-2 border-white/50">
                <AvatarImage src={post.user.image || "/placeholder.svg"} alt={post.user.name} />
                <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white">
                  {post.user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
            </Link>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Link href={`/profile/${post.user.id}`}>
                  <span className="font-semibold text-card-foreground hover:text-primary transition-colors">
                    {post.user.name}
                  </span>
                </Link>
                {getPostTypeIcon()}
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{formatTimeAgo(post.createdAt)}</span>
                {post.community && (
                  <>
                    <span>•</span>
                    <Badge variant="secondary" className="text-xs">
                      {post.community}
                    </Badge>
                  </>
                )}
              </div>
            </div>
          </div>

          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <p className="text-foreground leading-relaxed">
            {post.content.split(" ").map((word, index) => {
              if (word.startsWith("#")) {
                return (
                  <Badge key={index} variant="secondary" className="mx-1 cursor-pointer hover:bg-secondary/80">
                    {word}
                  </Badge>
                )
              }
              if (word.startsWith("@")) {
                return (
                  <span key={index} className="text-primary hover:underline cursor-pointer mx-1">
                    {word}
                  </span>
                )
              }
              return word + " "
            })}
          </p>

          {/* Images */}
          {post.images && post.images.length > 0 && (
            <div className="grid grid-cols-1 gap-4">
              {post.images.map((image, index) => (
                <div key={index} className="rounded-xl overflow-hidden">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Post image ${index + 1}`}
                    className="w-full h-auto max-h-96 object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-white/20 mt-4">
          <div className="flex items-center gap-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`flex items-center gap-2 ${isLiked ? "text-red-500" : "text-muted-foreground"}`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
              <span>{likesCount}</span>
            </Button>

            <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
              <MessageCircle className="w-4 h-4" />
              <span>{post.comments}</span>
            </Button>

            <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
              <Share2 className="w-4 h-4" />
              <span>{post.shares}</span>
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsBookmarked(!isBookmarked)}
            className={`${isBookmarked ? "text-primary" : "text-muted-foreground"}`}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
          </Button>
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}
