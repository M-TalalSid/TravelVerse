import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sparkles, Calendar, ArrowRight, Star, Zap, Users, Smartphone } from "lucide-react"

export default function UpdatesPage() {
  const updates = [
    {
      version: "v2.1.0",
      date: "December 15, 2024",
      type: "major",
      title: "iOS 26 Liquid Glassmorphism Design",
      description:
        "Complete visual overhaul with Apple's latest design language featuring liquid glass effects, enhanced animations, and improved dark mode.",
      features: [
        "New liquid glassmorphism interface",
        "Enhanced dark mode with better contrast",
        "Smooth animations throughout the app",
        "Improved mobile responsiveness",
      ],
      isLatest: true,
    },
    {
      version: "v2.0.5",
      date: "December 10, 2024",
      type: "patch",
      title: "Performance Improvements",
      description: "Various bug fixes and performance optimizations to make your experience smoother.",
      features: ["Faster page load times", "Reduced memory usage", "Fixed login issues", "Improved image loading"],
      isLatest: false,
    },
    {
      version: "v2.0.0",
      date: "November 28, 2024",
      type: "major",
      title: "Communities 2.0",
      description:
        "Major update to community features with enhanced discovery, better moderation tools, and improved user experience.",
      features: [
        "Advanced community discovery",
        "New moderation dashboard",
        "Enhanced user profiles",
        "Improved notification system",
        "Real-time chat improvements",
      ],
      isLatest: false,
    },
    {
      version: "v1.9.2",
      date: "November 15, 2024",
      type: "minor",
      title: "Mobile App Enhancements",
      description: "Significant improvements to the mobile experience with new features and better performance.",
      features: [
        "New mobile navigation",
        "Offline mode support",
        "Push notification improvements",
        "Camera integration updates",
      ],
      isLatest: false,
    },
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "major":
        return <Star className="w-5 h-5 text-accent" />
      case "minor":
        return <Zap className="w-5 h-5 text-blue-500" />
      case "patch":
        return <Users className="w-5 h-5 text-green-500" />
      default:
        return <Sparkles className="w-5 h-5 text-gray-500" />
    }
  }

  const getTypeBadge = (type: string) => {
    const variants = {
      major: "bg-accent/10 text-accent border-accent/20",
      minor: "bg-blue-500/10 text-blue-500 border-blue-500/20",
      patch: "bg-green-500/10 text-green-500 border-green-500/20",
    }

    return variants[type as keyof typeof variants] || variants.patch
  }

  return (
    <div className="min-h-screen bg-background">

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="secondary" className="mb-4 glass-subtle">
            <Sparkles className="w-4 h-4 mr-2 text-accent" />
            Product Updates
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            What's new in
            <span className="text-accent block">TravelVerse</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Stay up to date with the latest features, improvements, and fixes. We're constantly working to make your
            community experience better.
          </p>
        </div>

        {/* Latest Update Highlight */}
        <GlassCard className="p-8 mb-12 animate-slide-up border-accent/20">
          <div className="flex items-center space-x-2 mb-4">
            <Badge className="bg-accent/10 text-accent border-accent/20">Latest</Badge>
            <Badge className={getTypeBadge(updates[0].type)}>{updates[0].type} update</Badge>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">{updates[0].title}</h2>
          <p className="text-muted-foreground mb-4">{updates[0].description}</p>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-6">
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{updates[0].date}</span>
            </div>
            <span>•</span>
            <span>{updates[0].version}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {updates[0].features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2">
                <ArrowRight className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="text-sm text-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Update History */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-8">Update History</h2>
          <div className="space-y-6">
            {updates.slice(1).map((update, index) => (
              <GlassCard
                key={update.version}
                className="p-6 hover:scale-105 transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getTypeIcon(update.type)}
                    <div>
                      <h3 className="font-semibold text-foreground">{update.title}</h3>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-sm text-muted-foreground">{update.version}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground">{update.date}</span>
                      </div>
                    </div>
                  </div>
                  <Badge className={getTypeBadge(update.type)}>{update.type}</Badge>
                </div>

                <p className="text-sm text-muted-foreground mb-4">{update.description}</p>

                <div className="space-y-2">
                  {update.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <ArrowRight className="w-3 h-3 text-accent flex-shrink-0" />
                      <span className="text-xs text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <GlassCard className="p-8 text-center mt-12 animate-fade-in">
          <Smartphone className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="text-xl font-bold text-foreground mb-4">Never Miss an Update</h2>
          <p className="text-muted-foreground mb-6">
            Get notified about new features, improvements, and important announcements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-background/50"
            />
            <Button>Subscribe</Button>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
