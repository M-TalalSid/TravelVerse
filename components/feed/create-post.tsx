"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ImageIcon, MapPin, Smile, Hash, Dumbbell, Plane, GraduationCap, Globe } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export function CreatePost() {
  const { user } = useAuth()
  const [content, setContent] = useState("")
  const [postType, setPostType] = useState<"text" | "workout" | "trip" | "study">("text")
  const [community, setCommunity] = useState("")
  const [isPosting, setIsPosting] = useState(false)

  const handlePost = async () => {
    if (!content.trim()) return

    setIsPosting(true)
    // Simulate posting delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In a real app, you'd send this to your API
    // TODO: Implement API call to save post

    // Reset form
    setContent("")
    setPostType("text")
    setCommunity("")
    setIsPosting(false)
  }

  const getPostTypeIcon = () => {
    switch (postType) {
      case "workout":
        return <Dumbbell className="w-4 h-4 text-emerald-500" />
      case "trip":
        return <Plane className="w-4 h-4 text-blue-500" />
      case "study":
        return <GraduationCap className="w-4 h-4 text-purple-500" />
      default:
        return <Globe className="w-4 h-4 text-muted-foreground" />
    }
  }

  if (!user) {
    return (
      <GlassCard>
        <GlassCardContent className="p-6 text-center">
          <p className="text-muted-foreground">Sign in to create posts and join the conversation</p>
          <Button className="mt-4">Sign In</Button>
        </GlassCardContent>
      </GlassCard>
    )
  }

  return (
    <GlassCard>
      <GlassCardContent className="p-6">
        <div className="flex gap-4">
          <Avatar className="w-12 h-12 border-2 border-white/50">
            <AvatarImage src={user.image || "/placeholder.svg"} alt={user.name || ""} />
            <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white">
              {user.name?.[0] || "U"}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-4">
            {/* Post Type and Community Selection */}
            <div className="flex gap-2">
              <Select
                value={postType}
                onValueChange={(value) => setPostType(value as "text" | "workout" | "trip" | "study")}
              >
                <SelectTrigger className="w-40 bg-background/50">
                  <div className="flex items-center gap-2">
                    {getPostTypeIcon()}
                    <SelectValue />
                  </div>
                </SelectTrigger>
                <SelectContent className="glass">
                  <SelectItem value="text">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      General
                    </div>
                  </SelectItem>
                  <SelectItem value="workout">
                    <div className="flex items-center gap-2">
                      <Dumbbell className="w-4 h-4 text-emerald-500" />
                      Workout
                    </div>
                  </SelectItem>
                  <SelectItem value="trip">
                    <div className="flex items-center gap-2">
                      <Plane className="w-4 h-4 text-blue-500" />
                      Travel
                    </div>
                  </SelectItem>
                  <SelectItem value="study">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-purple-500" />
                      Learning
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>

              <Select value={community} onValueChange={setCommunity}>
                <SelectTrigger className="w-48 bg-background/50">
                  <SelectValue placeholder="Choose community" />
                </SelectTrigger>
                <SelectContent className="glass">
                  <SelectItem value="fitness-squad">Fitness Squad</SelectItem>
                  <SelectItem value="travel-circles">Travel Circles</SelectItem>
                  <SelectItem value="learning-hub">Learning Hub</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Content Input */}
            <Textarea
              placeholder="What's on your mind? Share your journey, progress, or discoveries..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-24 bg-background/50 border-0 resize-none text-base"
            />

            {/* Hashtag and Mention Suggestions */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="cursor-pointer hover:bg-secondary/20">
                <Hash className="w-3 h-3 mr-1" />
                FitnessJourney
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-secondary/20">
                <Hash className="w-3 h-3 mr-1" />
                TravelTuesday
              </Badge>
              <Badge variant="outline" className="cursor-pointer hover:bg-secondary/20">
                <Hash className="w-3 h-3 mr-1" />
                LearningGoals
              </Badge>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-white/20">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Photo
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-2" />
                  Location
                </Button>
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  <Smile className="w-4 h-4 mr-2" />
                  Emoji
                </Button>
              </div>

              <Button onClick={handlePost} disabled={!content.trim() || isPosting} className="px-6">
                {isPosting ? "Posting..." : "Post"}
              </Button>
            </div>
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}
