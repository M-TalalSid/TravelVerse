"use client"

import dynamic from "next/dynamic"
import { AuthGuard } from "@/components/auth/auth-guard"
const TripLogger = dynamic(() => import("@/components/travel/trip-logger").then(m => ({ default: m.TripLogger })), { ssr: false })
import { Button } from "@/components/ui/button"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Plane, MapPin, Camera, Users, Globe } from "lucide-react"

export default function TravelPage() {
  return (
    <AuthGuard message="Sign in to log trips and explore travel destinations.">
    <div className="min-h-screen">

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Plane className="w-8 h-8 text-blue-500" />
              <h1 className="text-4xl font-bold text-foreground">Travel Hub</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Document your adventures, share your experiences, and discover new destinations with fellow travelers
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <TripLogger />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Travel Stats */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-blue-500" />
                    Your Travel Stats
                  </GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Countries Visited</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cities Explored</span>
                    <span className="font-semibold">28</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total Trips</span>
                    <span className="font-semibold">15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Photos Shared</span>
                    <span className="font-semibold">342</span>
                  </div>
                </GlassCardContent>
              </GlassCard>

              {/* Quick Actions */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle>Quick Actions</GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-3">
                  <Button className="w-full justify-start">
                    <MapPin className="w-4 h-4 mr-2" />
                    Explore Destinations
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-background/50">
                    <Users className="w-4 h-4 mr-2" />
                    Join Travel Circle
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-background/50">
                    <Camera className="w-4 h-4 mr-2" />
                    Photo Gallery
                  </Button>
                </GlassCardContent>
              </GlassCard>

              {/* Bucket List */}
              <GlassCard>
                <GlassCardHeader>
                  <GlassCardTitle>Travel Bucket List</GlassCardTitle>
                </GlassCardHeader>
                <GlassCardContent className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/20">
                    <span className="text-sm">Visit Japan</span>
                    <Button size="sm" variant="ghost">
                      ✓
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/20">
                    <span className="text-sm">Northern Lights</span>
                    <Button size="sm" variant="ghost">
                      ✓
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/20">
                    <span className="text-sm">Safari in Africa</span>
                    <Button size="sm" variant="ghost">
                      ✓
                    </Button>
                  </div>
                  <Button variant="outline" className="w-full bg-background/50">
                    Add Destination
                  </Button>
                </GlassCardContent>
              </GlassCard>
            </div>
          </div>
        </div>
      </main>
    </div>
    </AuthGuard>
  )
}
