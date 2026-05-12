import { GlassCard } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle, AlertCircle, XCircle, Clock, Activity } from "lucide-react"

export default function StatusPage() {
  const services = [
    {
      name: "API Services",
      status: "operational",
      uptime: "99.9%",
      responseTime: "120ms",
    },
    {
      name: "Web Application",
      status: "operational",
      uptime: "99.8%",
      responseTime: "85ms",
    },
    {
      name: "Mobile App",
      status: "operational",
      uptime: "99.7%",
      responseTime: "95ms",
    },
    {
      name: "Database",
      status: "operational",
      uptime: "99.9%",
      responseTime: "45ms",
    },
    {
      name: "File Storage",
      status: "degraded",
      uptime: "98.2%",
      responseTime: "250ms",
    },
    {
      name: "Push Notifications",
      status: "operational",
      uptime: "99.5%",
      responseTime: "180ms",
    },
  ]

  const incidents = [
    {
      title: "Resolved: Slow file upload speeds",
      description: "Users experienced slower than normal file upload speeds between 2:00 PM - 3:30 PM PST.",
      status: "resolved",
      time: "2 hours ago",
    },
    {
      title: "Investigating: Intermittent login issues",
      description: "We're investigating reports of intermittent login failures for some users.",
      status: "investigating",
      time: "30 minutes ago",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "degraded":
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case "outage":
        return <XCircle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      operational: "bg-green-500/10 text-green-500 border-green-500/20",
      degraded: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
      outage: "bg-red-500/10 text-red-500 border-red-500/20",
      resolved: "bg-green-500/10 text-green-500 border-green-500/20",
      investigating: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    }

    return variants[status as keyof typeof variants] || variants.operational
  }

  return (
    <div className="min-h-screen bg-background">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="secondary" className="mb-4 glass-subtle">
            <Activity className="w-4 h-4 mr-2 text-accent" />
            System Status
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            All systems
            <span className="text-green-500 block">operational</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Real-time status of TravelVerse services and infrastructure. We're committed to keeping you informed about
            any service disruptions.
          </p>
        </div>

        {/* Overall Status */}
        <GlassCard className="p-6 mb-8 animate-slide-up">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <div>
                <h2 className="text-xl font-bold text-foreground">All Systems Operational</h2>
                <p className="text-sm text-muted-foreground">Last updated: 2 minutes ago</p>
              </div>
            </div>
            <Badge className="bg-green-500/10 text-green-500 border-green-500/20">99.8% Uptime</Badge>
          </div>
        </GlassCard>

        {/* Services Status */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Service Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <GlassCard
                key={service.name}
                className="p-6 hover:scale-105 transition-all duration-300 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(service.status)}
                    <h3 className="font-semibold text-foreground">{service.name}</h3>
                  </div>
                  <Badge className={getStatusBadge(service.status)}>{service.status}</Badge>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Uptime:</span>
                    <span className="ml-2 font-medium text-foreground">{service.uptime}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Response:</span>
                    <span className="ml-2 font-medium text-foreground">{service.responseTime}</span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Recent Incidents */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Recent Incidents</h2>
          <div className="space-y-4">
            {incidents.map((incident, index) => (
              <GlassCard
                key={incident.title}
                className="p-6 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-foreground">{incident.title}</h3>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusBadge(incident.status)}>{incident.status}</Badge>
                    <span className="text-sm text-muted-foreground">{incident.time}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{incident.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Subscribe to Updates */}
        <GlassCard className="p-8 text-center mt-12 animate-fade-in">
          <h2 className="text-xl font-bold text-foreground mb-4">Stay Updated</h2>
          <p className="text-muted-foreground mb-6">
            Subscribe to status updates and get notified about incidents and maintenance windows.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-background/50"
            />
            <Button>Subscribe</Button>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
