import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Users,
  MessageCircle,
  Heart,
  Share2,
  Zap,
  Shield,
  Smartphone,
  Sparkles,
  Globe,
  Camera,
  Bell,
  Search,
} from "lucide-react"

export default function FeaturesPage() {
  const features = [
    {
      icon: Users,
      title: "Niche Communities",
      description:
        "Join specialized communities for fitness, travel, learning, and more. Connect with people who share your passions.",
      badge: "Core Feature",
    },
    {
      icon: MessageCircle,
      title: "Real-time Chat",
      description: "Instant messaging with liquid glass design. Share thoughts, photos, and experiences seamlessly.",
      badge: "Communication",
    },
    {
      icon: Heart,
      title: "Smart Matching",
      description: "AI-powered recommendations to find your perfect community matches based on interests and activity.",
      badge: "AI Powered",
    },
    {
      icon: Share2,
      title: "Content Sharing",
      description: "Share photos, videos, and stories with beautiful glassmorphism effects and smooth animations.",
      badge: "Social",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance with instant loading and smooth transitions throughout the app.",
      badge: "Performance",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data is protected with end-to-end encryption and granular privacy controls.",
      badge: "Security",
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Perfect experience across all devices with responsive liquid glass design.",
      badge: "Cross-platform",
    },
    {
      icon: Sparkles,
      title: "iOS 26 Design",
      description: "Beautiful liquid glassmorphism interface inspired by the latest Apple design language.",
      badge: "Design",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Connect with people worldwide while maintaining local community feel.",
      badge: "Global",
    },
    {
      icon: Camera,
      title: "Rich Media",
      description: "Share high-quality photos and videos with advanced editing tools built-in.",
      badge: "Media",
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Intelligent notifications that keep you engaged without being overwhelming.",
      badge: "Smart",
    },
    {
      icon: Search,
      title: "Advanced Search",
      description: "Find exactly what you're looking for with powerful search and filtering options.",
      badge: "Discovery",
    },
  ]

  return (
    <div className="min-h-screen bg-background">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="secondary" className="mb-4 glass-subtle">
            <Sparkles className="w-4 h-4 mr-2 text-accent" />
            Features Overview
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Everything you need for
            <span className="text-accent block">meaningful connections</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Discover the powerful features that make TravelVerse the perfect platform for building authentic
            relationships in specialized communities.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <GlassCard
              key={feature.title}
              className="p-6 hover:scale-105 transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <Badge variant="outline" className="text-xs glass-subtle">
                      {feature.badge}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20 animate-fade-in">
          <GlassCard className="p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Ready to experience the future of social networking?
            </h2>
            <p className="text-muted-foreground mb-6">
              Join thousands of users already building meaningful connections in their niche communities.
            </p>
            <Button size="lg" className="btn-glass">
              Get Started Today
            </Button>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
