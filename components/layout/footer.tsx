import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, Github, Twitter, Instagram, Mail, Sparkles } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    product: [
      { name: "Features", href: "/features" },
      { name: "Communities", href: "/communities" },
      { name: "Pricing", href: "/pricing" },
      { name: "Updates", href: "/updates" },
    ],
    company: [
      { name: "About", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "Careers", href: "/careers" },
      { name: "Contact", href: "/contact" },
    ],
    support: [
      { name: "Help Center", href: "/help" },
      { name: "Privacy", href: "/privacy" },
      { name: "Terms", href: "/terms" },
      { name: "Status", href: "/status" },
    ],
  }

  const socialLinks = [
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "Instagram", href: "#", icon: Instagram },
    { name: "GitHub", href: "#", icon: Github },
    { name: "Email", href: "mailto:hello@travelverse.com", icon: Mail },
  ]

  return (
    <footer className="glass-strong border-t border-border/20 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4 group">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                <span className="text-accent-foreground font-bold text-sm">TV</span>
              </div>
              <span className="text-xl font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                TravelVerse
              </span>
            </div>
            <p className="text-muted-foreground text-sm mb-6 max-w-md leading-relaxed">
              Building meaningful connections in specialized communities. Join fitness enthusiasts, travel lovers, and
              lifelong learners in our liquid glass social experience.
            </p>
            <div className="flex items-center space-x-2 mb-4">
              <Badge variant="secondary" className="text-xs glass-subtle hover:glass-hover transition-all duration-300">
                <Heart className="w-3 h-3 mr-1 text-accent" />
                Made with love
              </Badge>
              <Badge variant="outline" className="text-xs glass-subtle">
                <Sparkles className="w-3 h-3 mr-1 text-accent" />
                iOS 26 Design
              </Badge>
            </div>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="sm"
                  className="w-11 h-11 p-0 hover:bg-accent/10 hover:text-accent btn-glass"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  asChild
                >
                  <Link href={social.href}>
                    <social.icon className="w-4 h-4" />
                    <span className="sr-only">{social.name}</span>
                  </Link>
                </Button>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <div key={category} className="animate-slide-up" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
              <h3 className="font-semibold text-foreground mb-4 hover:text-accent transition-colors duration-300 capitalize">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li
                    key={link.name}
                    className="animate-fade-in"
                    style={{ animationDelay: `${categoryIndex * 0.1 + linkIndex * 0.05}s` }}
                  >
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-accent transition-all duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border/30 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">© {currentYear} TravelVerse. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
