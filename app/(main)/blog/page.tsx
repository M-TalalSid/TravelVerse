import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, User, ArrowRight, BookOpen, Heart, MessageCircle } from "lucide-react"

export default function BlogPage() {
  const featuredPost = {
    title: "The Future of Niche Communities: Building Authentic Connections in a Digital World",
    excerpt:
      "Explore how specialized communities are reshaping social media and why authentic connections matter more than ever in our increasingly digital lives.",
    author: "Sarah Chen",
    date: "December 12, 2024",
    readTime: "8 min read",
    category: "Community",
    image: "/community-connection-digital-future.jpg",
  }

  const posts = [
    {
      title: "5 Tips for Building Engaging Fitness Communities",
      excerpt:
        "Learn how to create and maintain active fitness communities that motivate and inspire members to reach their goals.",
      author: "Mike Rodriguez",
      date: "December 8, 2024",
      readTime: "5 min read",
      category: "Fitness",
      likes: 42,
      comments: 12,
    },
    {
      title: "Travel Photography: Sharing Your Adventures",
      excerpt:
        "Best practices for sharing travel photos that tell compelling stories and inspire others to explore the world.",
      author: "Emma Thompson",
      date: "December 5, 2024",
      readTime: "6 min read",
      category: "Travel",
      likes: 38,
      comments: 8,
    },
    {
      title: "The Psychology of Learning Communities",
      excerpt: "Understanding how peer-to-peer learning works and why community-based education is so effective.",
      author: "Dr. James Wilson",
      date: "December 1, 2024",
      readTime: "10 min read",
      category: "Learning",
      likes: 56,
      comments: 15,
    },
    {
      title: "Designing for Accessibility in Social Apps",
      excerpt:
        "How we're making TravelVerse more inclusive and accessible for users with different abilities and needs.",
      author: "Alex Kim",
      date: "November 28, 2024",
      readTime: "7 min read",
      category: "Design",
      likes: 29,
      comments: 6,
    },
    {
      title: "Community Moderation Best Practices",
      excerpt:
        "Effective strategies for maintaining healthy, positive communities while preserving authentic discussions.",
      author: "Lisa Park",
      date: "November 25, 2024",
      readTime: "9 min read",
      category: "Community",
      likes: 47,
      comments: 11,
    },
  ]

  const categories = ["All", "Community", "Fitness", "Travel", "Learning", "Design", "Product"]

  return (
    <div className="min-h-screen bg-background">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="secondary" className="mb-4 glass-subtle">
            <BookOpen className="w-4 h-4 mr-2 text-accent" />
            Blog
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Stories from the
            <span className="text-accent block">community</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Insights, tips, and stories about building meaningful connections, growing communities, and making the most
            of your niche interests.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-slide-up">
          {categories.map((category, index) => (
            <Button
              key={category}
              variant={index === 0 ? "default" : "outline"}
              size="sm"
              className={`glass-subtle animate-scale-in ${index === 0 ? "bg-accent text-accent-foreground" : ""}`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Featured Post */}
        <GlassCard className="p-8 mb-16 animate-slide-up">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <Badge variant="secondary" className="mb-4 glass-subtle">
                Featured Post
              </Badge>
              <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">{featuredPost.title}</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">{featuredPost.excerpt}</p>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-6">
                <div className="flex items-center space-x-1">
                  <User className="w-4 h-4" />
                  <span>{featuredPost.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{featuredPost.date}</span>
                </div>
                <span>{featuredPost.readTime}</span>
              </div>
              <Button className="btn-glass">
                Read Article
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
            <div className="relative">
              <img
                src={featuredPost.image || "/placeholder.svg"}
                alt={featuredPost.title}
                className="w-full h-64 lg:h-80 object-cover rounded-2xl"
              />
              <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">{featuredPost.category}</Badge>
            </div>
          </div>
        </GlassCard>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <GlassCard
              key={post.title}
              className="p-6 hover:scale-105 transition-all duration-300 cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <Badge variant="outline" className="glass-subtle mb-3">
                  {post.category}
                </Badge>
                <h3 className="text-lg font-semibold text-foreground mb-2 text-balance">{post.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{post.excerpt}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                <div className="flex items-center space-x-2">
                  <User className="w-3 h-3" />
                  <span>{post.author}</span>
                </div>
                <span>{post.readTime}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Heart className="w-3 h-3" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="w-3 h-3" />
                    <span>{post.comments}</span>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{post.date}</span>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Newsletter Signup */}
        <GlassCard className="p-8 text-center mt-16 animate-fade-in">
          <BookOpen className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-4">Stay in the Loop</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Get the latest blog posts, community insights, and product updates delivered straight to your inbox. No
            spam, just valuable content.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-background/50"
            />
            <Button className="btn-glass">Subscribe</Button>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
