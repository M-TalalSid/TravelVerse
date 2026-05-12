import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MessageCircle, Phone, MapPin, Send } from "lucide-react"

export default function ContactPage() {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email Us",
      description: "Get in touch via email",
      contact: "hello@travelverse.com",
      action: "Send Email",
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Chat with our support team",
      contact: "Available 24/7",
      action: "Start Chat",
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Speak with our team",
      contact: "+1 (555) 123-4567",
      action: "Call Now",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      description: "Our headquarters",
      contact: "San Francisco, CA",
      action: "Get Directions",
    },
  ]

  return (
    <div className="min-h-screen bg-background">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="secondary" className="mb-4 glass-subtle">
            <MessageCircle className="w-4 h-4 mr-2 text-accent" />
            Contact Us
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Let's start a<span className="text-accent block">conversation</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Have questions, feedback, or just want to say hello? We'd love to hear from you. Our team is here to help
            make your TravelVerse experience amazing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <GlassCard className="p-8 animate-slide-up">
            <h2 className="text-2xl font-bold text-foreground mb-6">Send us a message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
                  <Input placeholder="John" className="glass-input" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
                  <Input placeholder="Doe" className="glass-input" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <Input type="email" placeholder="john@example.com" className="glass-input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                <Input placeholder="How can we help?" className="glass-input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <Textarea
                  placeholder="Tell us more about your question or feedback..."
                  rows={6}
                  className="glass-input resize-none"
                />
              </div>
              <Button className="w-full btn-glass">
                <Send className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            </form>
          </GlassCard>

          {/* Contact Methods */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-6 animate-fade-in">Other ways to reach us</h2>
            {contactMethods.map((method, index) => (
              <GlassCard
                key={method.title}
                className="p-6 hover:scale-105 transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <method.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{method.title}</h3>
                    <p className="text-sm text-muted-foreground mb-1">{method.description}</p>
                    <p className="text-sm font-medium text-accent">{method.contact}</p>
                  </div>
                  <Button variant="outline" size="sm" className="glass-subtle bg-transparent">
                    {method.action}
                  </Button>
                </div>
              </GlassCard>
            ))}

            {/* FAQ Link */}
            <GlassCard className="p-6 text-center animate-fade-in">
              <h3 className="font-semibold text-foreground mb-2">Looking for quick answers?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Check out our help center for frequently asked questions and guides.
              </p>
              <Button variant="outline" className="glass-subtle bg-transparent">
                Visit Help Center
              </Button>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}
