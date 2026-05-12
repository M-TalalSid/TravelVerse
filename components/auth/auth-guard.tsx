"use client"

import React from "react"
import { useAuth } from "@/lib/auth-context"
import { GlassCard, GlassCardContent } from "@/components/ui/glass-card"
import { Button } from "@/components/ui/button"
import { Lock, LogIn } from "lucide-react"
import Link from "next/link"

interface AuthGuardProps {
  children: React.ReactNode
  /** Optional message shown on the sign-in prompt */
  message?: string
}

/**
 * Wraps a page to require authentication.
 * Shows a branded sign-in prompt instead of the page content when unauthenticated.
 * Does NOT redirect automatically — lets the user choose to sign in or go home.
 */
export function AuthGuard({ children, message }: AuthGuardProps) {
  const { user, loading } = useAuth()

  // While checking auth state, show nothing (loading.tsx handles the skeleton)
  if (loading) {
    return null
  }

  // Unauthenticated: show sign-in prompt
  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 pt-20">
          <GlassCard className="max-w-md w-full text-center">
            <GlassCardContent className="py-12 px-8 space-y-6">
              {/* Icon */}
              <div className="mx-auto w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center">
                <Lock className="w-10 h-10 text-accent" />
              </div>

              {/* Title & Description */}
              <div className="space-y-3">
                <h2 className="text-2xl font-bold text-foreground">Sign in required</h2>
                <p className="text-muted-foreground text-pretty leading-relaxed">
                  {message || "You need to be signed in to access this page. Sign in to continue your journey."}
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <Button className="gap-2" asChild>
                  <Link href="/auth/signin">
                    <LogIn className="w-4 h-4" />
                    Sign In
                  </Link>
                </Button>
                <Button variant="outline" className="gap-2 bg-background/50" asChild>
                  <Link href="/auth/signup">
                    Create Account
                  </Link>
                </Button>
              </div>

              {/* Demo hint */}
              <p className="text-xs text-muted-foreground/60">
                Try demo@travelverse.com / demo123
              </p>
            </GlassCardContent>
          </GlassCard>
      </div>
    )
  }

  // Authenticated: render the page
  return <>{children}</>
}
