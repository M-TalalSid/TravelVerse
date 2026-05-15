'use client'

import {
  GlassCard,
  GlassCardContent,
  GlassCardDescription,
  GlassCardHeader,
  GlassCardTitle,
} from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { Dumbbell, Plane, GraduationCap, Users, TrendingUp, Zap, ArrowRight, Star } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const features = [
    {
      icon: Dumbbell,
      title: 'Fitness Communities',
      description: 'Track workouts, share progress, and motivate each other in dedicated fitness squads.',
      color: 'text-accent',
    },
    {
      icon: Plane,
      title: 'Travel Circles',
      description: 'Share adventures, discover destinations, and connect with fellow travelers worldwide.',
      color: 'text-primary',
    },
    {
      icon: GraduationCap,
      title: 'Learning Hubs',
      description: 'Study together, share knowledge, and accelerate your learning journey with peers.',
      color: 'text-secondary',
    },
  ]

  const stats = [
    { label: 'Active Communities', value: '50+', icon: Users },
    { label: 'Daily Posts', value: '1.2K', icon: TrendingUp },
    { label: 'Success Stories', value: '500+', icon: Star },
  ]

  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <section className="section-spacing pt-20 sm:pt-24 md:pt-28 lg:pt-32">
        <div className="container-responsive">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <ScrollReveal animation="fade-in" duration={400}>
              <Badge variant="secondary" className="mb-4 sm:mb-6 px-4 py-2 text-sm sm:text-base">
                <Zap className="w-4 h-4 mr-2" />
                Now in Beta
              </Badge>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={100}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-balance mb-4 sm:mb-6 bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
                Connect With Your All-In-One Gateway For Travel Guidance, Fitness & Learning
              </h1>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={200}>
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground text-balance max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed px-4">
                Join specialized communities for fitness enthusiasts, travel lovers, and lifelong learners. Share your
                journey, track progress, and grow together.
              </p>
            </ScrollReveal>
            <ScrollReveal animation="fade-up" delay={300}>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center px-4">
                <Button
                  size="lg"
                  className="text-base sm:text-lg md:text-xl px-6 sm:px-8 py-5 sm:py-6 glass-hover bg-accent hover:bg-accent/90"
                  asChild
                >
                  <Link href="/dashboard">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-base sm:text-lg md:text-xl px-6 sm:px-8 py-5 sm:py-6 glass-subtle bg-transparent"
                  asChild
                >
                  <Link href="/communities">Explore Communities</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>

          {/* Stats — staggered reveal */}
          <div className="grid-responsive-3 mb-12 sm:mb-16 md:mb-20">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} animation="fade-up" index={i} stagger={100}>
                <GlassCard className="text-center glass-hover">
                  <GlassCardContent className="pt-4 sm:pt-6">
                    <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mx-auto mb-3 sm:mb-4 text-accent" />
                    <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-card-foreground mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm sm:text-base md:text-lg text-muted-foreground">{stat.label}</div>
                  </GlassCardContent>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          {/* Features — staggered reveal */}
          <div className="grid-responsive-3">
            {features.map((feature, i) => (
              <ScrollReveal key={feature.title} animation="fade-up" index={i} stagger={120}>
                <GlassCard hover className="h-full">
                  <GlassCardHeader>
                    <feature.icon className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 ${feature.color} mb-3 sm:mb-4`} />
                    <GlassCardTitle>{feature.title}</GlassCardTitle>
                    <GlassCardDescription>{feature.description}</GlassCardDescription>
                  </GlassCardHeader>
                  <GlassCardContent>
                    <Button
                      variant="ghost"
                      className="w-full justify-between group hover:bg-accent/10 hover:text-accent text-sm sm:text-base"
                    >
                      Explore
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </GlassCardContent>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section (M6 enhancement) */}
      <section className="section-spacing-small">
        <div className="container-responsive">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal animation="scale-in">
              {/* Gradient border wrapper */}
              <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-accent/40 via-secondary/30 to-accent/40">
                <GlassCard className="text-center glass-strong rounded-2xl">
                  <GlassCardHeader>
                    <GlassCardTitle className="text-2xl sm:text-3xl md:text-4xl mb-3 sm:mb-4">
                      Ready to Find Your Community?
                    </GlassCardTitle>
                    <GlassCardDescription className="text-base sm:text-lg md:text-xl leading-relaxed">
                      Join thousands of people already connecting, growing, and achieving their goals together.
                    </GlassCardDescription>
                  </GlassCardHeader>
                  <GlassCardContent>
                    <Button
                      size="lg"
                      className="text-base sm:text-lg md:text-xl px-6 sm:px-8 py-5 sm:py-6 bg-accent hover:bg-accent/90 shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300"
                      asChild
                    >
                      <Link href="/dashboard">
                        Join TravelVerse Today
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Link>
                    </Button>
                  </GlassCardContent>
                </GlassCard>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
