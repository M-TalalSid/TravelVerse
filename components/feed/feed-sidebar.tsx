"use client"

import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp, Users, Calendar, ArrowRight, Flame, Trophy } from "lucide-react"
import { mockUsers } from "@/lib/mock-data"

export function FeedSidebar() {
  const suggestedUsers = mockUsers.slice(0, 3)
  const upcomingEvents = [
    { id: 1, title: "Virtual Fitness Challenge", date: "Tomorrow", participants: 234 },
    { id: 2, title: "Travel Photography Contest", date: "This Weekend", participants: 89 },
    { id: 3, title: "AI/ML Study Group", date: "Next Week", participants: 156 },
  ]

  return (
    <div className="space-y-6">
      {/* Trending Topics */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Trending Now
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-card-foreground">#FitnessJourney</div>
              <div className="text-sm text-muted-foreground">2.3K posts today</div>
            </div>
            <Flame className="w-4 h-4 text-orange-500" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-card-foreground">#TravelTuesday</div>
              <div className="text-sm text-muted-foreground">1.8K posts today</div>
            </div>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-card-foreground">#LearningGoals</div>
              <div className="text-sm text-muted-foreground">956 posts today</div>
            </div>
            <Trophy className="w-4 h-4 text-yellow-500" />
          </div>
        </GlassCardContent>
      </GlassCard>

      {/* Suggested Users */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            People to Follow
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent className="space-y-4">
          {suggestedUsers.map((user) => (
            <div key={user.id} className="flex items-center gap-3">
              <Avatar className="w-10 h-10 border border-white/50">
                <AvatarImage src={user.image || "/placeholder.svg"} alt={user.name} />
                <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-sm">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="font-medium text-card-foreground truncate">{user.name}</div>
                <div className="text-sm text-muted-foreground truncate">{user.bio}</div>
              </div>

              <Button size="sm" variant="outline" className="bg-background/50 text-xs">
                Follow
              </Button>
            </div>
          ))}

          <Button variant="ghost" className="w-full justify-between text-primary">
            See more suggestions
            <ArrowRight className="w-4 h-4" />
          </Button>
        </GlassCardContent>
      </GlassCard>

      {/* Upcoming Events */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Upcoming Events
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent className="space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="space-y-2">
              <div className="font-medium text-card-foreground">{event.title}</div>
              <div className="flex items-center justify-between text-sm">
                <Badge variant="secondary">{event.date}</Badge>
                <span className="text-muted-foreground">{event.participants} joined</span>
              </div>
            </div>
          ))}

          <Button variant="ghost" className="w-full justify-between text-primary">
            View all events
            <ArrowRight className="w-4 h-4" />
          </Button>
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}
