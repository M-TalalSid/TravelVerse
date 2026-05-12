import type { Metadata } from "next"
import ProfilePageClient from "./profile-page-client"

export const metadata: Metadata = {
  title: "Profile - TravelVerse",
  description: "View and manage your profile, track your achievements, and connect with your community",
}

export default function ProfilePage() {
  return <ProfilePageClient />
}
