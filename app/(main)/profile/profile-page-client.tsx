"use client"

import { useAuth } from "@/lib/auth-context"
import { ProfileHeader } from "@/components/profile/profile-header"
import { ProfileStats } from "@/components/profile/profile-stats"
import { ProfileBadges } from "@/components/profile/profile-badges"
import { mockUsers } from "@/lib/mock-data"
import { redirect } from "next/navigation"

export default function ProfilePageClient() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="pt-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="animate-pulse space-y-6">
              <div className="h-64 bg-muted rounded-2xl" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="h-48 bg-muted rounded-2xl" />
                <div className="h-48 bg-muted rounded-2xl" />
                <div className="h-48 bg-muted rounded-2xl" />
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

  // In a real app, you'd fetch the user data from your database
  // For now, we'll use mock data
  const mockUser = mockUsers[0]

  return (
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <ProfileHeader user={mockUser} isOwnProfile={true} />
          <ProfileStats user={mockUser} />
          <ProfileBadges badges={mockUser.badges} />
        </div>
      </main>
    </div>
  )
}
