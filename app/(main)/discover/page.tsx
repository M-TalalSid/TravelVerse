import { UserCard } from "@/components/social/user-card"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Users, TrendingUp } from "lucide-react"
import { mockUsers } from "@/lib/mock-data"

export default function DiscoverPage() {
  const suggestedUsers = mockUsers
  const trendingTopics = [
    { tag: "#FitnessJourney", count: 482 },
    { tag: "#TravelTuesday", count: 356 },
    { tag: "#LearningGoals", count: 271 },
    { tag: "#HealthyLifestyle", count: 198 },
    { tag: "#DigitalNomad", count: 143 },
  ]

  return (
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-foreground">Discover People</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Find like-minded people in your niche communities and expand your network
            </p>
          </div>

          {/* Search and Filters */}
          <GlassCard>
            <GlassCardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search for people, interests, or skills..." className="pl-10 bg-background/50" />
                </div>
                <Button variant="outline" className="bg-background/50">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>
            </GlassCardContent>
          </GlassCard>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Suggested Users */}
              <section>
                <div className="flex items-center gap-2 mb-6">
                  <Users className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">Suggested for You</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {suggestedUsers.map((user) => (
                    <UserCard key={user.id} user={user} />
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Trending Topics */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    Trending Topics
                  </GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-3">
                  {trendingTopics.map((topic) => (
                    <div key={topic.tag} className="flex items-center justify-between">
                      <Badge variant="secondary" className="cursor-pointer hover:bg-secondary/80">
                        {topic.tag}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{topic.count}</span>
                    </div>
                  ))}
                </GlassCardContent>
              </GlassCard>

              {/* Quick Stats */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle>Community Stats</GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Active Users</span>
                    <span className="font-semibold">12.5K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Posts Today</span>
                    <span className="font-semibold">1.2K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">New Members</span>
                    <span className="font-semibold">+89</span>
                  </div>
                </GlassCardContent>
              </GlassCard>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
