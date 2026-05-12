import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, Users, Sparkles, Target, Globe, Shield } from "lucide-react"

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Authentic Connections",
      description: "We believe in fostering genuine relationships over superficial interactions.",
    },
    {
      icon: Users,
      title: "Community First",
      description: "Every feature is designed to strengthen communities and bring people together.",
    },
    {
      icon: Shield,
      title: "Privacy & Safety",
      description: "Your data and safety are our top priorities in everything we build.",
    },
    {
      icon: Globe,
      title: "Inclusive Design",
      description: "Creating spaces where everyone feels welcome and valued.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="secondary" className="mb-4 glass-subtle">
            <Heart className="w-4 h-4 mr-2 text-accent" />
            About Us
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Building the future of
            <span className="text-accent block">niche communities</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            TravelVerse was born from the belief that the most meaningful connections happen when people share genuine
            passions and interests.
          </p>
        </div>

        {/* Story Section */}
        <GlassCard className="p-8 mb-16 animate-slide-up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                In a world of endless scrolling and superficial likes, we saw the need for something different.
                TravelVerse started as a simple idea: what if social media could help people find their tribe?
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                We built a platform where fitness enthusiasts, travel lovers, and lifelong learners could connect
                authentically. Our liquid glass design isn't just beautiful—it represents transparency, clarity, and the
                fluid nature of genuine human connections.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, thousands of users have found their communities, made lasting friendships, and discovered new
                passions through TravelVerse.
              </p>
            </div>
            <div className="relative">
              <div className="w-full h-64 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl flex items-center justify-center glass-subtle">
                <Sparkles className="w-16 h-16 text-accent" />
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <GlassCard
                key={value.title}
                className="p-6 hover:scale-105 transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Mission */}
        <GlassCard className="p-8 text-center animate-fade-in">
          <Target className="w-16 h-16 text-accent mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            To create the most beautiful and meaningful social platform where people can discover their passions,
            connect with like-minded individuals, and build lasting relationships in specialized communities.
          </p>
          <Button className="mt-6 btn-glass">Join Our Community</Button>
        </GlassCard>
      </div>
    </div>
  )
}
