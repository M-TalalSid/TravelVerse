import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  HelpCircle,
  Search,
  Users,
  MessageCircle,
  Settings,
  Shield,
  Smartphone,
  Book,
  ChevronRight,
} from "lucide-react"

export default function HelpPage() {
  const categories = [
    {
      icon: Users,
      title: "Getting Started",
      description: "Learn the basics of TravelVerse",
      articles: 12,
    },
    {
      icon: MessageCircle,
      title: "Communities & Chat",
      description: "How to join and participate in communities",
      articles: 8,
    },
    {
      icon: Settings,
      title: "Account Settings",
      description: "Manage your profile and preferences",
      articles: 6,
    },
    {
      icon: Shield,
      title: "Privacy & Safety",
      description: "Keep your account secure and private",
      articles: 10,
    },
    {
      icon: Smartphone,
      title: "Mobile App",
      description: "Using TravelVerse on your phone",
      articles: 5,
    },
    {
      icon: Book,
      title: "Community Guidelines",
      description: "Rules and best practices",
      articles: 4,
    },
  ]

  const popularArticles = [
    "How to join your first community",
    "Setting up your profile",
    "Understanding privacy settings",
    "How to report inappropriate content",
    "Using the mobile app",
    "Creating engaging posts",
  ]

  return (
    <div className="min-h-screen bg-background">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="secondary" className="mb-4 glass-subtle">
            <HelpCircle className="w-4 h-4 mr-2 text-accent" />
            Help Center
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            How can we
            <span className="text-accent block">help you?</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty mb-8">
            Find answers to common questions, learn how to use TravelVerse, and get the most out of your community
            experience.
          </p>

          {/* Search */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input placeholder="Search for help articles..." className="pl-12 h-14 text-lg glass-input" />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Browse by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <GlassCard
                key={category.title}
                className="p-6 hover:scale-105 transition-all duration-300 cursor-pointer animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <category.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{category.title}</h3>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                    <Badge variant="outline" className="text-xs glass-subtle">
                      {category.articles} articles
                    </Badge>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Popular Articles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Popular Articles</h2>
            <GlassCard className="p-6">
              <div className="space-y-4">
                {popularArticles.map((article, index) => (
                  <div
                    key={article}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-accent/5 transition-colors duration-200 cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <span className="text-sm text-foreground">{article}</span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Contact Support */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Still Need Help?</h2>
            <GlassCard className="p-6">
              <div className="text-center">
                <MessageCircle className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Contact Support</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Can't find what you're looking for? Our support team is here to help.
                </p>
                <div className="space-y-3">
                  <Button className="w-full btn-glass">Start Live Chat</Button>
                  <Button variant="outline" className="w-full glass-subtle bg-transparent">
                    Send Email
                  </Button>
                </div>
              </div>
            </GlassCard>

            {/* Community */}
            <GlassCard className="p-6 mt-6">
              <div className="text-center">
                <Users className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">Community Forum</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Connect with other users and get help from the community.
                </p>
                <Button variant="outline" className="glass-subtle bg-transparent">
                  Visit Forum
                </Button>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}
