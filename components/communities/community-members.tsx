"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Search, Users, Crown, Shield, UserPlus, MessageCircle } from "lucide-react"
import { mockUsers } from "@/lib/mock-data"

export function CommunityMembers() {
  const [searchTerm, setSearchTerm] = useState("")

  // Mock members data with roles
  const members = mockUsers.map((user, index) => ({
    ...user,
    role: index === 0 ? "admin" : index === 1 ? "moderator" : "member",
    joinedAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000),
  }))

  const filteredMembers = members.filter((member) => member.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Crown className="w-4 h-4 text-yellow-500" />
      case "moderator":
        return <Shield className="w-4 h-4 text-blue-500" />
      default:
        return null
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">Admin</Badge>
      case "moderator":
        return <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">Moderator</Badge>
      default:
        return null
    }
  }

  return (
    <GlassCard>
      <GlassCardHeader>
        <GlassCardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5 text-primary" />
          Members ({members.length})
        </GlassCardTitle>

        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-background/50"
          />
        </div>
      </GlassCardHeader>

      <GlassCardContent className="space-y-4">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="flex items-center gap-4 p-4 rounded-xl bg-muted/20 hover:bg-muted/30 transition-colors"
          >
            <Avatar className="w-12 h-12 border-2 border-white/50">
              <AvatarImage src={member.image || "/placeholder.svg"} alt={member.name} />
              <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-card-foreground truncate">{member.name}</span>
                {getRoleIcon(member.role)}
              </div>
              <div className="text-sm text-muted-foreground truncate">{member.bio}</div>
              <div className="flex items-center gap-2 mt-1">
                {getRoleBadge(member.role)}
                <Badge variant="secondary">Level {member.level}</Badge>
              </div>
            </div>

            <div className="text-right text-sm text-muted-foreground">
              <div>Joined {member.joinedAt.toLocaleDateString()}</div>
              <div>{member.totalPoints} points</div>
            </div>

            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="bg-background/50">
                <UserPlus className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="outline" className="bg-background/50">
                <MessageCircle className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}

        {filteredMembers.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No members found</p>
            <p className="text-sm">Try adjusting your search terms</p>
          </div>
        )}
      </GlassCardContent>
    </GlassCard>
  )
}
