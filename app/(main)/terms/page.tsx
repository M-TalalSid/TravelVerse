import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { FileText, Scale, Users, Shield } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="secondary" className="mb-4 glass-subtle">
            <FileText className="w-4 h-4 mr-2 text-accent" />
            Terms of Service
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Terms of
            <span className="text-accent block">Service</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Last updated: December 2024. These terms govern your use of TravelVerse and outline our mutual rights and
            responsibilities.
          </p>
        </div>

        {/* Key Points */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <GlassCard className="p-6 text-center animate-scale-in">
            <Scale className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-2">Fair Use</h3>
            <p className="text-sm text-muted-foreground">Use our platform respectfully and legally</p>
          </GlassCard>
          <GlassCard className="p-6 text-center animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <Users className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-2">Community</h3>
            <p className="text-sm text-muted-foreground">Help us maintain a positive environment</p>
          </GlassCard>
          <GlassCard className="p-6 text-center animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <Shield className="w-8 h-8 text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-2">Protection</h3>
            <p className="text-sm text-muted-foreground">Your rights and our responsibilities</p>
          </GlassCard>
        </div>

        {/* Terms Content */}
        <GlassCard className="p-8 animate-slide-up">
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <h2 className="text-2xl font-bold text-foreground mb-4">Acceptance of Terms</h2>
            <p className="text-muted-foreground mb-6">
              By accessing or using TravelVerse, you agree to be bound by these Terms of Service and all applicable
              laws and regulations.
            </p>

            <h2 className="text-2xl font-bold text-foreground mb-4">Use of Service</h2>
            <h3 className="text-xl font-semibold text-foreground mb-3">Permitted Use</h3>
            <ul className="text-muted-foreground mb-6 space-y-2">
              <li>• Create an account and join communities</li>
              <li>• Share content and interact with other users</li>
              <li>• Use our features for their intended purposes</li>
              <li>• Provide feedback and suggestions</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground mb-3">Prohibited Activities</h3>
            <ul className="text-muted-foreground mb-6 space-y-2">
              <li>• Harassment, bullying, or threatening behavior</li>
              <li>• Sharing illegal, harmful, or inappropriate content</li>
              <li>• Impersonating others or creating fake accounts</li>
              <li>• Spamming or unauthorized commercial activities</li>
              <li>• Attempting to hack or disrupt our services</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">User Content</h2>
            <p className="text-muted-foreground mb-6">
              You retain ownership of content you post on TravelVerse. However, by posting content, you grant us a
              license to use, display, and distribute that content on our platform.
            </p>

            <h3 className="text-xl font-semibold text-foreground mb-3">Content Guidelines</h3>
            <ul className="text-muted-foreground mb-6 space-y-2">
              <li>• Content must be original or properly attributed</li>
              <li>• No copyrighted material without permission</li>
              <li>• Content should be relevant to the community</li>
              <li>• Respect others' privacy and rights</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Account Responsibilities</h2>
            <ul className="text-muted-foreground mb-6 space-y-2">
              <li>• Keep your account information accurate and up-to-date</li>
              <li>• Maintain the security of your account credentials</li>
              <li>• Notify us immediately of any unauthorized access</li>
              <li>• You are responsible for all activity on your account</li>
            </ul>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Privacy</h2>
            <p className="text-muted-foreground mb-6">
              Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and
              protect your information.
            </p>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Termination</h2>
            <p className="text-muted-foreground mb-6">
              We may suspend or terminate your account if you violate these terms. You may also delete your account at
              any time through your account settings.
            </p>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Disclaimers</h2>
            <p className="text-muted-foreground mb-6">
              TravelVerse is provided "as is" without warranties of any kind. We do not guarantee uninterrupted or
              error-free service.
            </p>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Changes to Terms</h2>
            <p className="text-muted-foreground mb-6">
              We may update these terms from time to time. We'll notify you of significant changes and your continued
              use constitutes acceptance of the updated terms.
            </p>

            <h2 className="text-2xl font-bold text-foreground mb-4 mt-8">Contact Information</h2>
            <p className="text-muted-foreground">
              If you have questions about these Terms of Service, contact us at{" "}
              <a href="mailto:legal@travelverse.com" className="text-accent hover:underline">
                legal@travelverse.com
              </a>
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
