import { CommunityCard } from "@/components/communities/community-card"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Plus, TrendingUp, Users, Dumbbell, Plane, GraduationCap } from "lucide-react"
import { mockCommunities } from "@/lib/mock-data"

export default function CommunitiesPage() {
  const categories = [
    { id: "all", label: "All Communities", icon: Users, count: mockCommunities.length },
    {
      id: "fitness",
      label: "Fitness",
      icon: Dumbbell,
      count: mockCommunities.filter((c) => c.category === "fitness").length,
    },
    {
      id: "travel",
      label: "Travel",
      icon: Plane,
      count: mockCommunities.filter((c) => c.category === "travel").length,
    },
    {
      id: "learning",
      label: "Learning",
      icon: GraduationCap,
      count: mockCommunities.filter((c) => c.category === "learning").length,
    },
  ]

  const trendingCommunities = mockCommunities.filter((c) => c.members > 10000)
  const recommendedCommunities = mockCommunities.filter((c) => !c.isJoined)

  return (
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <ScrollReveal animation="fade-up">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold text-foreground">Communities</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Join specialized communities to connect with like-minded people and grow together
              </p>
            </div>
          </ScrollReveal>

          {/* Search and Filters */}
          <GlassCard>
            <GlassCardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search communities by name, topic, or interest..."
                    className="pl-10 bg-background/50"
                  />
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="bg-background/50">
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Community
                  </Button>
                </div>
              </div>
            </GlassCardContent>
          </GlassCard>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Categories */}
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-6">Browse by Category</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {categories.map((category, i) => (
                    <ScrollReveal key={category.id} animation="fade-up" index={i} stagger={80}>
                      <GlassCard hover className="cursor-pointer h-full">
                        <GlassCardContent className="p-6 text-center">
                          <category.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                          <div className="font-semibold text-card-foreground">{category.label}</div>
                          <div className="text-sm text-muted-foreground">{category.count} communities</div>
                        </GlassCardContent>
                      </GlassCard>
                    </ScrollReveal>
                  ))}
                </div>
              </section>

              {/* Trending Communities */}
              <section>
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">Trending Communities</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {trendingCommunities.map((community) => (
                    <CommunityCard key={community.id} community={community} />
                  ))}
                </div>
              </section>

              {/* Recommended Communities */}
              <section>
                <div className="flex items-center gap-2 mb-6">
                  <Users className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-semibold text-foreground">Recommended for You</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recommendedCommunities.map((community) => (
                    <CommunityCard key={community.id} community={community} />
                  ))}
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle>Community Stats</GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Communities</span>
                    <span className="font-semibold">{mockCommunities.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Members</span>
                    <span className="font-semibold">
                      {mockCommunities.reduce((sum, c) => sum + c.members, 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Active Today</span>
                    <span className="font-semibold">2.3K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">New This Week</span>
                    <span className="font-semibold">+12</span>
                  </div>
                </GlassCardContent>
              </GlassCard>

              {/* Popular Tags */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle>Popular Tags</GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {[
                      "#Fitness",
                      "#Travel",
                      "#Learning",
                      "#Wellness",
                      "#Adventure",
                      "#Study",
                      "#Motivation",
                      "#Goals",
                    ].map((tag) => (
                      <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-secondary/80">
                        {tag}
                      </Badge>
                    ))}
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
