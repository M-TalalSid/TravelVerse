"use client"

import { use, useState } from "react"
import { CommunityHeader } from "@/components/communities/community-header"
import { CommunityLeaderboard } from "@/components/communities/community-leaderboard"
import { CommunityMembers } from "@/components/communities/community-members"
import { PostCard } from "@/components/feed/post-card"
import { CreatePost } from "@/components/feed/create-post"
import { Button } from "@/components/ui/button"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { Home, Users, Trophy, Calendar } from "lucide-react"
import { mockCommunities, mockPosts } from "@/lib/mock-data"
import { notFound } from "next/navigation"

interface CommunityPageProps {
  params: Promise<{ id: string }>
}

export default function CommunityPage({ params }: CommunityPageProps) {
  const { id } = use(params)
  const [activeTab, setActiveTab] = useState("feed")

  // Find the community
  const community = mockCommunities.find((c) => c.id === id)

  if (!community) {
    notFound()
  }

  // Filter posts for this community
  const communityPosts = mockPosts.filter(
    (post) =>
      post.community === community.name ||
      post.type ===
        community.category.slice(0, -1) +
          (community.category === "fitness" ? "workout" : community.category === "travel" ? "trip" : "study"),
  )

  const tabs = [
    { id: "feed", label: "Feed", icon: Home },
    { id: "members", label: "Members", icon: Users },
    { id: "leaderboard", label: "Leaderboard", icon: Trophy },
    { id: "events", label: "Events", icon: Calendar },
  ]

  return (
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Community Header */}
          <CommunityHeader community={community} />

          {/* Navigation Tabs */}
          <GlassCard>
            <GlassCardContent className="p-6">
              <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "outline"}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 ${activeTab === tab.id ? "" : "bg-background/50 hover:bg-background/70"}`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </Button>
                ))}
              </div>
            </GlassCardContent>
          </GlassCard>

          {/* Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {activeTab === "feed" && (
                <div className="space-y-6">
                  {community.isJoined && <CreatePost />}

                  {communityPosts.length > 0 ? (
                    communityPosts.map((post) => <PostCard key={post.id} post={post} />)
                  ) : (
                    <GlassCard>
                      <GlassCardContent className="p-12 text-center">
                        <Home className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                        <h3 className="text-xl font-semibold text-card-foreground mb-2">No posts yet</h3>
                        <p className="text-muted-foreground mb-4">
                          Be the first to share something with this community!
                        </p>
                        {community.isJoined && <Button>Create First Post</Button>}
                      </GlassCardContent>
                    </GlassCard>
                  )}
                </div>
              )}

              {activeTab === "members" && <CommunityMembers />}

              {activeTab === "events" && (
                <GlassCard>
                  <GlassCardContent className="p-12 text-center">
                    <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <h3 className="text-xl font-semibold text-card-foreground mb-2">No events scheduled</h3>
                    <p className="text-muted-foreground mb-4">
                      Community events will appear here when they're created.
                    </p>
                    <Button>
                      <Calendar className="w-4 h-4 mr-2" />
                      Create Event
                    </Button>
                  </GlassCardContent>
                </GlassCard>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {activeTab === "leaderboard" ? (
                <CommunityLeaderboard category={community.category} />
              ) : (
                <>
                  <CommunityLeaderboard category={community.category} />

                  {/* Community Rules */}
                  <GlassCard>
                    <GlassCardContent className="p-6">
                      <h3 className="font-semibold text-card-foreground mb-4">Community Guidelines</h3>
                      <div className="space-y-3 text-sm text-muted-foreground">
                        <div className="flex items-start gap-2">
                          <span className="font-semibold text-primary">1.</span>
                          <span>Be respectful and supportive of all members</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-semibold text-primary">2.</span>
                          <span>Share relevant content and experiences</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-semibold text-primary">3.</span>
                          <span>No spam or self-promotion without permission</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-semibold text-primary">4.</span>
                          <span>Help others achieve their goals</span>
                        </div>
                      </div>
                    </GlassCardContent>
                  </GlassCard>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
