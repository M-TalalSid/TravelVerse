import { GlassCard, GlassCardContent, GlassCardHeader } from "@/components/ui/glass-card"
import { Skeleton } from "@/components/ui/skeleton"

/**
 * Reusable page-level loading skeleton.
 * Matches the glassmorphism design system with shimmer animations.
 */

/** Full-width hero skeleton for landing-style pages */
export function HeroSkeleton() {
  return (
    <div className="text-center space-y-6 py-12 px-4">
      <Skeleton className="h-8 w-32 mx-auto rounded-full" />
      <Skeleton className="h-12 w-3/4 mx-auto" />
      <Skeleton className="h-12 w-1/2 mx-auto" />
      <Skeleton className="h-5 w-2/3 mx-auto" />
      <div className="flex gap-4 justify-center pt-4">
        <Skeleton className="h-10 w-36 rounded-lg" />
        <Skeleton className="h-10 w-36 rounded-lg" />
      </div>
    </div>
  )
}

/** Grid of card skeletons (e.g., communities, blog, features) */
export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <GlassCard key={`card-skeleton-${i}`}>
          <GlassCardHeader>
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2 mt-2" />
          </GlassCardHeader>
          <GlassCardContent>
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-5/6 mb-4" />
            <Skeleton className="h-8 w-24 rounded-lg" />
          </GlassCardContent>
        </GlassCard>
      ))}
    </div>
  )
}

/** Dashboard-style skeleton with sidebar and main content */
export function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main content */}
      <div className="lg:col-span-2 space-y-6">
        <GlassCard>
          <GlassCardContent className="py-6 space-y-4">
            <div className="flex items-center gap-4">
              <Skeleton className="w-12 h-12 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-3 w-1/4" />
              </div>
            </div>
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-8 w-24 rounded-lg" />
          </GlassCardContent>
        </GlassCard>
        {Array.from({ length: 3 }).map((_, i) => (
          <GlassCard key={`feed-skeleton-${i}`}>
            <GlassCardContent className="py-6 space-y-4">
              <div className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-20" />
                </div>
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-40 w-full rounded-lg" />
            </GlassCardContent>
          </GlassCard>
        ))}
      </div>
      {/* Sidebar */}
      <div className="space-y-6">
        <GlassCard>
          <GlassCardContent className="py-6 space-y-4">
            <Skeleton className="h-5 w-1/2" />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={`sidebar-skeleton-${i}`} className="flex items-center gap-3">
                <Skeleton className="w-8 h-8 rounded-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </GlassCardContent>
        </GlassCard>
      </div>
    </div>
  )
}

/** Simple page skeleton with title + content cards */
export function PageSkeleton({ cards = 3 }: { cards?: number }) {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <Skeleton className="h-10 w-64 mx-auto" />
        <Skeleton className="h-5 w-96 mx-auto max-w-full" />
      </div>
      {Array.from({ length: cards }).map((_, i) => (
        <GlassCard key={`page-skeleton-${i}`}>
          <GlassCardContent className="py-6 space-y-4">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
          </GlassCardContent>
        </GlassCard>
      ))}
    </div>
  )
}

/** Profile-style skeleton */
export function ProfileSkeleton() {
  return (
    <div className="space-y-6">
      <GlassCard>
        <GlassCardContent className="py-8 flex flex-col items-center space-y-4">
          <Skeleton className="w-24 h-24 rounded-full" />
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-64 max-w-full" />
          <div className="flex gap-8 pt-4">
            <div className="text-center space-y-2">
              <Skeleton className="h-6 w-12 mx-auto" />
              <Skeleton className="h-3 w-16" />
            </div>
            <div className="text-center space-y-2">
              <Skeleton className="h-6 w-12 mx-auto" />
              <Skeleton className="h-3 w-16" />
            </div>
            <div className="text-center space-y-2">
              <Skeleton className="h-6 w-12 mx-auto" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}

/** Leaderboard-style skeleton */
export function LeaderboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <Skeleton className="h-10 w-48 mx-auto" />
        <Skeleton className="h-5 w-72 mx-auto max-w-full" />
      </div>
      <GlassCard>
        <GlassCardContent className="py-6 space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={`lb-skeleton-${i}`} className="flex items-center gap-3 p-3 rounded-xl bg-muted/10">
              <Skeleton className="w-8 h-8 rounded-full" />
              <Skeleton className="w-8 h-8 rounded-full" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}

/** Settings-style skeleton with form fields */
export function SettingsSkeleton() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="space-y-2">
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-5 w-64" />
      </div>
      {Array.from({ length: 3 }).map((_, i) => (
        <GlassCard key={`setting-skeleton-${i}`}>
          <GlassCardContent className="py-6 space-y-6">
            <Skeleton className="h-6 w-40" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-10 w-full rounded-lg" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-10 w-full rounded-lg" />
              </div>
            </div>
          </GlassCardContent>
        </GlassCard>
      ))}
    </div>
  )
}
