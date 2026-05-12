"use client"

import { useState } from "react"
import { Leaderboard } from "@/components/gamification/leaderboard"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { Trophy, Dumbbell, Plane, GraduationCap } from "lucide-react"
import { mockUsers } from "@/lib/mock-data"

export default function LeaderboardPage() {
  const [activeCategory, setActiveCategory] = useState<"overall" | "fitness" | "travel" | "learning">("overall")

  const categories = [
    { id: "overall" as const, name: "Overall", icon: Trophy, color: "text-yellow-500" },
    { id: "fitness" as const, name: "Fitness", icon: Dumbbell, color: "text-red-500" },
    { id: "travel" as const, name: "Travel", icon: Plane, color: "text-blue-500" },
    { id: "learning" as const, name: "Learning", icon: GraduationCap, color: "text-purple-500" },
  ]

  // Sort users by points for demo
  const sortedUsers = [...mockUsers].sort((a, b) => b.totalPoints - a.totalPoints)

  return (
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Trophy className="w-8 h-8 text-yellow-500" />
              <h1 className="text-4xl font-bold text-foreground">Leaderboard</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how you rank against other community members
            </p>
          </div>

          {/* Category Filters */}
          <GlassCard>
            <GlassCardContent className="p-4">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const Icon = category.icon
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                        activeCategory === category.id
                          ? "bg-primary/20 text-primary border border-primary/30"
                          : "bg-muted/20 text-muted-foreground hover:bg-muted/30"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${activeCategory === category.id ? "text-primary" : category.color}`} />
                      {category.name}
                    </button>
                  )
                })}
              </div>
            </GlassCardContent>
          </GlassCard>

          {/* Leaderboard */}
          <Leaderboard users={sortedUsers} currentUserId="1" category={activeCategory} />
        </div>
      </main>
    </div>
  )
}
