"use client"

import { AuthGuard } from "@/components/auth/auth-guard"
import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { GlassCard } from "@/components/ui/glass-card"
import { ThemeToggle } from "@/components/theme-toggle"
import { User, Bell, Shield, Palette, Save, Camera } from "lucide-react"

export default function SettingsPage() {
  const { user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const [settings, setSettings] = useState({
    name: user?.name || "",
    email: user?.email || "",
    bio: user?.bio || "",
    location: user?.location || "",
    website: user?.website || "",
    phone: user?.phone || "",
    birthDate: user?.birthDate || "",
    notifications: {
      email: true,
      push: true,
      mentions: true,
      follows: true,
      likes: false,
      comments: true,
    },
    privacy: {
      profileVisible: true,
      showEmail: false,
      showPhone: false,
      allowMessages: true,
      showActivity: true,
    },
  })

  const handleSave = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
    // Show success message (you could add a toast here)
  }

  const handleNotificationChange = (key: string, value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value,
      },
    }))
  }

  const handlePrivacyChange = (key: string, value: boolean) => {
    setSettings((prev) => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [key]: value,
      },
    }))
  }

  return (
    <AuthGuard message="Sign in to manage your account settings and preferences.">
    <div className="min-h-screen">

      <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your account preferences and privacy settings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <GlassCard className="p-6 animate-slide-up">
              <nav className="space-y-2">
                <Button variant="ghost" className="w-full justify-start bg-accent/10 text-accent">
                  <User className="mr-3 h-4 w-4" />
                  Profile
                </Button>
                <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                  <Bell className="mr-3 h-4 w-4" />
                  Notifications
                </Button>
                <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                  <Shield className="mr-3 h-4 w-4" />
                  Privacy
                </Button>
                <Button variant="ghost" className="w-full justify-start hover:bg-accent/10">
                  <Palette className="mr-3 h-4 w-4" />
                  Appearance
                </Button>
              </nav>
            </GlassCard>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {/* Profile Settings */}
            <GlassCard className="p-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center space-x-2 mb-6">
                <User className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold">Profile Information</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center glass-subtle">
                      <User className="h-8 w-8 text-accent" />
                    </div>
                    <Button size="sm" className="absolute -bottom-1 -right-1 rounded-full w-8 h-8 p-0">
                      <Camera className="h-4 w-4" />
                    </Button>
                  </div>
                  <div>
                    <h3 className="font-medium">{user?.name}</h3>
                    <p className="text-sm text-muted-foreground">Change profile photo</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={settings.name}
                      onChange={(e) => setSettings((prev) => ({ ...prev, name: e.target.value }))}
                      className="glass-subtle"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={settings.email}
                      onChange={(e) => setSettings((prev) => ({ ...prev, email: e.target.value }))}
                      className="glass-subtle"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={settings.phone}
                      onChange={(e) => setSettings((prev) => ({ ...prev, phone: e.target.value }))}
                      className="glass-subtle"
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={settings.location}
                      onChange={(e) => setSettings((prev) => ({ ...prev, location: e.target.value }))}
                      className="glass-subtle"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={settings.bio}
                    onChange={(e) => setSettings((prev) => ({ ...prev, bio: e.target.value }))}
                    className="glass-subtle"
                    rows={3}
                  />
                </div>
              </div>
            </GlassCard>

            {/* Notification Settings */}
            <GlassCard className="p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="flex items-center space-x-2 mb-6">
                <Bell className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold">Notifications</h2>
              </div>

              <div className="space-y-4">
                {Object.entries(settings.notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <Label className="capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</Label>
                      <p className="text-sm text-muted-foreground">
                        {key === "email" && "Receive notifications via email"}
                        {key === "push" && "Receive push notifications"}
                        {key === "mentions" && "When someone mentions you"}
                        {key === "follows" && "When someone follows you"}
                        {key === "likes" && "When someone likes your posts"}
                        {key === "comments" && "When someone comments on your posts"}
                      </p>
                    </div>
                    <Switch checked={value} onCheckedChange={(checked) => handleNotificationChange(key, checked)} />
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Privacy Settings */}
            <GlassCard className="p-6 animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <div className="flex items-center space-x-2 mb-6">
                <Shield className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold">Privacy & Security</h2>
              </div>

              <div className="space-y-4">
                {Object.entries(settings.privacy).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <Label className="capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</Label>
                      <p className="text-sm text-muted-foreground">
                        {key === "profileVisible" && "Make your profile visible to others"}
                        {key === "showEmail" && "Display email on your profile"}
                        {key === "showPhone" && "Display phone number on your profile"}
                        {key === "allowMessages" && "Allow others to send you messages"}
                        {key === "showActivity" && "Show your activity status"}
                      </p>
                    </div>
                    <Switch checked={value} onCheckedChange={(checked) => handlePrivacyChange(key, checked)} />
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Appearance Settings */}
            <GlassCard className="p-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <div className="flex items-center space-x-2 mb-6">
                <Palette className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-semibold">Appearance</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Theme</Label>
                    <p className="text-sm text-muted-foreground">Choose your preferred theme</p>
                  </div>
                  <ThemeToggle />
                </div>
              </div>
            </GlassCard>

            <div className="flex justify-end animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <Button
                onClick={handleSave}
                disabled={isLoading}
                className="bg-accent hover:bg-accent/90 text-accent-foreground btn-glass"
              >
                <Save className="mr-2 h-4 w-4" />
                {isLoading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
    </AuthGuard>
  )
}
