"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { Globe, Dumbbell, Plane, GraduationCap, TrendingUp, Clock, Users } from "lucide-react"

interface FeedFiltersProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
}

export function FeedFilters({ activeFilter, onFilterChange }: FeedFiltersProps) {
  const filters = [
    { id: "all", label: "All Posts", icon: Globe },
    { id: "following", label: "Following", icon: Users },
    { id: "trending", label: "Trending", icon: TrendingUp },
    { id: "recent", label: "Recent", icon: Clock },
  ]

  const categories = [
    { id: "fitness", label: "Fitness", icon: Dumbbell, color: "text-emerald-500" },
    { id: "travel", label: "Travel", icon: Plane, color: "text-blue-500" },
    { id: "learning", label: "Learning", icon: GraduationCap, color: "text-purple-500" },
  ]

  return (
    <GlassCard>
      <GlassCardContent className="p-6">
        <div className="space-y-6">
          {/* Main Filters */}
          <div>
            <h3 className="text-sm font-semibold text-card-foreground mb-3">Feed Type</h3>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <Button
                  key={filter.id}
                  variant={activeFilter === filter.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => onFilterChange(filter.id)}
                  className={`flex items-center gap-2 ${
                    activeFilter === filter.id ? "" : "bg-background/50 hover:bg-background/70"
                  }`}
                >
                  <filter.icon className="w-4 h-4" />
                  {filter.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Category Filters */}
          <div>
            <h3 className="text-sm font-semibold text-card-foreground mb-3">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeFilter === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => onFilterChange(category.id)}
                  className={`flex items-center gap-2 ${
                    activeFilter === category.id ? "" : "bg-background/50 hover:bg-background/70"
                  }`}
                >
                  <category.icon className={`w-4 h-4 ${category.color}`} />
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Trending Hashtags */}
          <div>
            <h3 className="text-sm font-semibold text-card-foreground mb-3">Trending</h3>
            <div className="flex flex-wrap gap-2">
              {["#FitnessJourney", "#TravelTuesday", "#LearningGoals", "#HealthyLifestyle"].map((tag) => (
                <Badge key={tag} variant="secondary" className="cursor-pointer hover:bg-secondary/80">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </GlassCardContent>
    </GlassCard>
  )
}
