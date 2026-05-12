"use client"

import { use } from "react"
import { ProfileHeader } from "@/components/profile/profile-header"
import { ProfileStats } from "@/components/profile/profile-stats"
import { ProfileBadges } from "@/components/profile/profile-badges"
import { mockUsers } from "@/lib/mock-data"
import { notFound } from "next/navigation"

interface ProfilePageProps {
  params: Promise<{ id: string }>
}

export default function UserProfilePage({ params }: ProfilePageProps) {
  const { id } = use(params)

  // In a real app, you'd fetch the user data from your database
  const user = mockUsers.find((u) => u.id === id)

  if (!user) {
    notFound()
  }

  return (
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <ProfileHeader user={user} isOwnProfile={false} isFollowing={false} />
          <ProfileStats user={user} />
          <ProfileBadges badges={user.badges} />
        </div>
      </main>
    </div>
  )
}
