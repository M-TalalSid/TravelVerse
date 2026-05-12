"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { MapPin, Calendar, Camera, DollarSign, Star, Plus, Minus, Plane } from "lucide-react"

export function TripLogger() {
  const [tripData, setTripData] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    description: "",
    budget: "",
    rating: 0,
    highlights: [""],
  })

  const addHighlight = () => {
    setTripData({
      ...tripData,
      highlights: [...tripData.highlights, ""],
    })
  }

  const removeHighlight = (index: number) => {
    setTripData({
      ...tripData,
      highlights: tripData.highlights.filter((_, i) => i !== index),
    })
  }

  const updateHighlight = (index: number, value: string) => {
    const updated = tripData.highlights.map((highlight, i) => (i === index ? value : highlight))
    setTripData({ ...tripData, highlights: updated })
  }

  const setRating = (rating: number) => {
    setTripData({ ...tripData, rating })
  }

  const saveTrip = () => {
    // In a real app, you'd save to your database
    // TODO: Implement API call to save trip
    alert("Trip logged successfully! Share your adventure with the community!")
  }

  return (
    <div className="space-y-6">
      {/* Trip Overview */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <Plane className="w-5 h-5 text-blue-500" />
            Log Your Trip
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="title">Trip Title</Label>
              <Input
                id="title"
                placeholder="Amazing weekend in Paris"
                value={tripData.title}
                onChange={(e) => setTripData({ ...tripData, title: e.target.value })}
                className="bg-background/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="destination">Destination</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="destination"
                  placeholder="Paris, France"
                  value={tripData.destination}
                  onChange={(e) => setTripData({ ...tripData, destination: e.target.value })}
                  className="pl-10 bg-background/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="start-date">Start Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="start-date"
                  type="date"
                  value={tripData.startDate}
                  onChange={(e) => setTripData({ ...tripData, startDate: e.target.value })}
                  className="pl-10 bg-background/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="end-date">End Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="end-date"
                  type="date"
                  value={tripData.endDate}
                  onChange={(e) => setTripData({ ...tripData, endDate: e.target.value })}
                  className="pl-10 bg-background/50"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Tell us about your amazing journey..."
              value={tripData.description}
              onChange={(e) => setTripData({ ...tripData, description: e.target.value })}
              className="min-h-24 bg-background/50"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="budget">Budget (Optional)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="budget"
                  type="number"
                  placeholder="1500"
                  value={tripData.budget}
                  onChange={(e) => setTripData({ ...tripData, budget: e.target.value })}
                  className="pl-10 bg-background/50"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Overall Rating</Label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Button key={star} variant="ghost" size="sm" onClick={() => setRating(star)} className="p-1">
                    <Star
                      className={`w-6 h-6 ${
                        star <= tripData.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                      }`}
                    />
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </GlassCardContent>
      </GlassCard>

      {/* Trip Highlights */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle>Trip Highlights</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>What were the best parts of your trip?</Label>
            <Button onClick={addHighlight} size="sm" variant="outline" className="bg-background/50">
              <Plus className="w-4 h-4 mr-2" />
              Add Highlight
            </Button>
          </div>

          {tripData.highlights.map((highlight, index) => (
            <div key={index} className="flex gap-2">
              <Input
                placeholder="e.g., Visited the Eiffel Tower at sunset"
                value={highlight}
                onChange={(e) => updateHighlight(index, e.target.value)}
                className="bg-background/50"
              />
              {tripData.highlights.length > 1 && (
                <Button
                  onClick={() => removeHighlight(index)}
                  size="sm"
                  variant="ghost"
                  className="text-red-500 hover:text-red-600"
                >
                  <Minus className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </GlassCardContent>
      </GlassCard>

      {/* Photos Section */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-primary" />
            Trip Photos
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="border-2 border-dashed border-border rounded-xl p-12 text-center">
            <Camera className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-semibold text-card-foreground mb-2">Add Your Photos</h3>
            <p className="text-muted-foreground mb-4">Share the beautiful moments from your journey</p>
            <Button variant="outline" className="bg-background/50">
              <Camera className="w-4 h-4 mr-2" />
              Upload Photos
            </Button>
          </div>
        </GlassCardContent>
      </GlassCard>

      <Button onClick={saveTrip} className="w-full" size="lg">
        Save Trip Log
      </Button>
    </div>
  )
}
