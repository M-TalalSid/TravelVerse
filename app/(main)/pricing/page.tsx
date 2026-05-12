import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, Sparkles, Crown, Zap } from "lucide-react"

export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for getting started with niche communities",
      icon: Sparkles,
      features: [
        "Join up to 3 communities",
        "Basic messaging",
        "Profile customization",
        "Mobile app access",
        "Community discovery",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Pro",
      price: "$9",
      period: "per month",
      description: "For active community members who want more",
      icon: Zap,
      features: [
        "Unlimited communities",
        "Advanced messaging",
        "Priority support",
        "Custom themes",
        "Analytics dashboard",
        "Early feature access",
        "Enhanced privacy controls",
      ],
      cta: "Start Pro Trial",
      popular: true,
    },
    {
      name: "Premium",
      price: "$19",
      period: "per month",
      description: "For community leaders and power users",
      icon: Crown,
      features: [
        "Everything in Pro",
        "Create communities",
        "Advanced moderation tools",
        "Custom branding",
        "API access",
        "White-label options",
        "Dedicated support",
        "Advanced analytics",
      ],
      cta: "Go Premium",
      popular: false,
    },
  ]

  return (
    <div className="min-h-screen bg-background">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="secondary" className="mb-4 glass-subtle">
            <Crown className="w-4 h-4 mr-2 text-accent" />
            Pricing Plans
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Choose your
            <span className="text-accent block">perfect plan</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Start free and upgrade as your community engagement grows. All plans include our beautiful liquid glass
            interface and core social features.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <GlassCard
              key={plan.name}
              className={`p-8 relative hover:scale-105 transition-all duration-300 animate-scale-in ${
                plan.popular ? "ring-2 ring-accent/50" : ""
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent text-accent-foreground">
                  Most Popular
                </Badge>
              )}

              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <plan.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full btn-glass ${plan.popular ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}`}
                variant={plan.popular ? "default" : "outline"}
              >
                {plan.cta}
              </Button>
            </GlassCard>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 text-center animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <GlassCard className="p-6 text-left">
              <h3 className="font-semibold text-foreground mb-2">Can I change plans anytime?</h3>
              <p className="text-sm text-muted-foreground">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </GlassCard>
            <GlassCard className="p-6 text-left">
              <h3 className="font-semibold text-foreground mb-2">Is there a free trial?</h3>
              <p className="text-sm text-muted-foreground">
                Pro and Premium plans come with a 14-day free trial. No credit card required.
              </p>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  )
}
