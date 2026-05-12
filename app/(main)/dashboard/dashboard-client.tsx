"use client"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { redirect } from "next/navigation"
import { CreatePost } from "@/components/feed/create-post"
import { PostCard } from "@/components/feed/post-card"
import { FeedFilters } from "@/components/feed/feed-filters"
import { FeedSidebar } from "@/components/feed/feed-sidebar"
import { mockPosts } from "@/lib/mock-data"

export default function DashboardClient() {
  const { user, loading } = useAuth()
  const [activeFilter, setActiveFilter] = useState("all")

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="pt-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="space-y-6">
              <div className="h-32 skeleton rounded-2xl" />
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3 space-y-6">
                  <div className="h-48 skeleton rounded-2xl" />
                  <div className="h-48 skeleton rounded-2xl" />
                </div>
                <div className="space-y-6">
                  <div className="h-64 skeleton rounded-2xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    redirect("/auth/signin")
  }

  // Filter posts based on active filter
  const filteredPosts = mockPosts.filter((post) => {
    switch (activeFilter) {
      case "fitness":
        return post.type === "workout"
      case "travel":
        return post.type === "trip"
      case "learning":
        return post.type === "study"
      case "trending":
        return post.likes > 50
      case "recent":
        return new Date(post.createdAt) > new Date(Date.now() - 24 * 60 * 60 * 1000)
      default:
        return true
    }
  })

  return (
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Feed */}
            <div className="lg:col-span-3 space-y-6">
              {/* Create Post */}
              <CreatePost />

              {/* Feed Filters */}
              <FeedFilters activeFilter={activeFilter} onFilterChange={setActiveFilter} />

              {/* Posts */}
              <div className="space-y-6">
                {filteredPosts.length > 0 ? (
                  filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>No posts found for the selected filter.</p>
                    <p className="text-sm mt-2">Try selecting a different filter or create a new post!</p>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <FeedSidebar />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
