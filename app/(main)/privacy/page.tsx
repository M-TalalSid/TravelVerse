import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Shield, Lock, Eye, Users } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="secondary" className="mb-4 glass-subtle">
            <Shield className="w-4 h-4 mr-2 text-accent" />
            Privacy Policy
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Your privacy is
            <span className="text-accent block">our priority</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Last updated: December 2024. We're committed to protecting your personal information and being transparent
            about how we collect, use, and share your data.
          </p>
        </div>

        {/* Privacy Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <GlassCard className="p-6 text-center animate-scale-in">
            <Lock className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-2">Encrypted Data</h3>
            <p className="text-sm text-muted-foreground">All your data is encrypted in transit and at rest</p>
          </GlassCard>
          <GlassCard className="p-6 text-center animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <Eye className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-2">No Tracking</h3>
            <p className="text-sm text-muted-foreground">We don't sell your data or track you across the web</p>
          </GlassCard>
          <GlassCard className="p-6 text-center animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <Users className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-2">Your Control</h3>
            <p className="text-sm text-muted-foreground">You control what you share and with whom</p>
          </GlassCard>
        </div>

        {/* Privacy Policy Content */}
        <GlassCard className="p-8 animate-slide-up">
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <h2 className="text-2xl font-bold text-foreground mb-4">Information We Collect</h2>
            <p className="text-muted-foreground mb-6">
              We collect information you provide directly to us, such as when you create an account, join communities,
              or contact us for support.
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-3">Account Information</h3>
            <ul className="text-muted-foreground mb-6 space-y-2">
              <li>• Email address and username</li>
              <li>• Profile information you choose to provide</li>
              <li>• Community preferences and interests</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground mb-3">Usage Information</h3>
            <ul className="text-muted-foreground mb-6 space-y-2">
              <li>• How you interact with our platform</li>
              <li>• Communities you join and content you share</li>
              <li>• Device and browser information</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">How We Use Your Information</h2>
            <p className="text-muted-foreground mb-6">
              We use the information we collect to provide, maintain, and improve our services.
            </p>

            <ul className="text-muted-foreground mb-6 space-y-2">
              <li>• To create and maintain your account</li>
              <li>• To connect you with relevant communities</li>
              <li>• To send you important updates and notifications</li>
              <li>• To improve our platform and develop new features</li>
              <li>• To ensure the safety and security of our community</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Information Sharing</h2>
            <p className="text-muted-foreground mb-6">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your
              consent, except as described in this policy.
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-3">We may share information:</h3>
            <ul className="text-muted-foreground mb-6 space-y-2">
              <li>• With your consent or at your direction</li>
              <li>• To comply with legal obligations</li>
              <li>• To protect our rights and prevent fraud</li>
              <li>• With service providers who help us operate our platform</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Your Rights and Choices</h2>
            <p className="text-muted-foreground mb-6">You have several rights regarding your personal information:</p>

            <ul className="text-muted-foreground mb-6 space-y-2">
              <li>• Access and update your account information</li>
              <li>• Delete your account and associated data</li>
              <li>• Control your privacy settings</li>
              <li>• Opt out of non-essential communications</li>
              <li>• Request a copy of your data</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Data Security</h2>
            <p className="text-muted-foreground mb-6">
              We implement appropriate technical and organizational measures to protect your personal information
              against unauthorized access, alteration, disclosure, or destruction.
            </p>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Contact Us</h2>
            <p className="text-muted-foreground">
              If you have any questions about this Privacy Policy, please contact us at{" "}
              <a href="mailto:privacy@travelverse.com" className="text-accent hover:underline">
                privacy@travelverse.com
              </a>
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
