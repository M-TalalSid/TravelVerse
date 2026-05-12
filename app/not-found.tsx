import { Button } from "@/components/ui/button"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { Navbar } from "@/components/navigation/navbar"
import { MapPinOff, Home, Search, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="min-h-[80vh] flex items-center justify-center px-4 pt-20">
        <GlassCard className="max-w-lg w-full text-center">
          <GlassCardContent className="py-12 px-8 space-y-6">
            {/* Icon */}
            <div className="mx-auto w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center">
              <MapPinOff className="w-10 h-10 text-accent" />
            </div>

            {/* 404 Number */}
            <div className="text-7xl font-bold text-foreground/10 select-none">404</div>

            {/* Title & Description */}
            <div className="space-y-3">
              <h1 className="text-2xl font-bold text-foreground">Page not found</h1>
              <p className="text-muted-foreground text-pretty leading-relaxed">
                Looks like this page has wandered off the trail.
                The page you&apos;re looking for doesn&apos;t exist or has been moved.
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button className="gap-2" asChild>
                <Link href="/">
                  <Home className="w-4 h-4" />
                  Back to Home
                </Link>
              </Button>
              <Button variant="outline" className="gap-2 bg-background/50" asChild>
                <Link href="/discover">
                  <Search className="w-4 h-4" />
                  Discover
                </Link>
              </Button>
            </div>

            {/* Helpful links */}
            <div className="pt-4 border-t border-border/30">
              <p className="text-sm text-muted-foreground mb-3">Popular destinations:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  { label: "Dashboard", href: "/dashboard" },
                  { label: "Communities", href: "/communities" },
                  { label: "Leaderboard", href: "/leaderboard" },
                  { label: "Help Center", href: "/help" },
                ].map((link) => (
                  <Button key={link.href} variant="ghost" size="sm" className="text-xs" asChild>
                    <Link href={link.href}>
                      <ArrowLeft className="w-3 h-3 mr-1" />
                      {link.label}
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
          </GlassCardContent>
        </GlassCard>
      </div>
    </div>
  )
}
