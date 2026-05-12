"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Minus, Play, Pause, RotateCcw, Dumbbell, Clock, Flame } from "lucide-react"

export function WorkoutTracker() {
  const [isActive, setIsActive] = useState(false)
  const [time, setTime] = useState(0)
  const [workoutType, setWorkoutType] = useState("")
  const [exercises, setExercises] = useState([{ name: "", sets: 1, reps: 10, weight: 0 }])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const addExercise = () => {
    setExercises([...exercises, { name: "", sets: 1, reps: 10, weight: 0 }])
  }

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index))
  }

  const updateExercise = (index: number, field: string, value: string | number) => {
    const updated = exercises.map((exercise, i) => (i === index ? { ...exercise, [field]: value } : exercise))
    setExercises(updated)
  }

  const startTimer = () => {
    setIsActive(true)
    // In a real app, you'd use setInterval here
  }

  const pauseTimer = () => {
    setIsActive(false)
  }

  const resetTimer = () => {
    setIsActive(false)
    setTime(0)
  }

  const saveWorkout = () => {
    // In a real app, you'd save to your database
    // TODO: Implement API call to save workout
    alert("Workout saved! Keep up the great work!")
  }

  return (
    <div className="space-y-6">
      {/* Timer Card */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-emerald-500" />
            Workout Timer
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent className="space-y-6">
          <div className="text-center">
            <div className="text-6xl font-bold text-card-foreground mb-4">{formatTime(time)}</div>
            <div className="flex justify-center gap-4">
              <Button onClick={isActive ? pauseTimer : startTimer} size="lg" className="px-8">
                {isActive ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                {isActive ? "Pause" : "Start"}
              </Button>
              <Button onClick={resetTimer} variant="outline" size="lg" className="bg-background/50">
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-xl bg-muted/20">
              <Clock className="w-6 h-6 mx-auto mb-2 text-blue-500" />
              <div className="text-2xl font-bold text-card-foreground">{Math.floor(time / 60)}</div>
              <div className="text-sm text-muted-foreground">Minutes</div>
            </div>
            <div className="p-4 rounded-xl bg-muted/20">
              <Flame className="w-6 h-6 mx-auto mb-2 text-orange-500" />
              <div className="text-2xl font-bold text-card-foreground">{Math.floor(time * 0.15)}</div>
              <div className="text-sm text-muted-foreground">Calories</div>
            </div>
            <div className="p-4 rounded-xl bg-muted/20">
              <Dumbbell className="w-6 h-6 mx-auto mb-2 text-emerald-500" />
              <div className="text-2xl font-bold text-card-foreground">{exercises.length}</div>
              <div className="text-sm text-muted-foreground">Exercises</div>
            </div>
          </div>
        </GlassCardContent>
      </GlassCard>

      {/* Workout Details */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle>Workout Details</GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="workout-type">Workout Type</Label>
            <Select value={workoutType} onValueChange={setWorkoutType}>
              <SelectTrigger className="bg-background/50">
                <SelectValue placeholder="Select workout type" />
              </SelectTrigger>
              <SelectContent className="glass">
                <SelectItem value="strength">Strength Training</SelectItem>
                <SelectItem value="cardio">Cardio</SelectItem>
                <SelectItem value="flexibility">Flexibility</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Exercises */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Exercises</Label>
              <Button onClick={addExercise} size="sm" variant="outline" className="bg-background/50">
                <Plus className="w-4 h-4 mr-2" />
                Add Exercise
              </Button>
            </div>

            {exercises.map((exercise, index) => (
              <div key={index} className="p-4 rounded-xl bg-muted/20 space-y-4">
                <div className="flex items-center justify-between">
                  <Input
                    placeholder="Exercise name"
                    value={exercise.name}
                    onChange={(e) => updateExercise(index, "name", e.target.value)}
                    className="bg-background/50"
                  />
                  {exercises.length > 1 && (
                    <Button
                      onClick={() => removeExercise(index)}
                      size="sm"
                      variant="ghost"
                      className="text-red-500 hover:text-red-600"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs">Sets</Label>
                    <Input
                      type="number"
                      value={exercise.sets}
                      onChange={(e) => updateExercise(index, "sets", Number.parseInt(e.target.value))}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Reps</Label>
                    <Input
                      type="number"
                      value={exercise.reps}
                      onChange={(e) => updateExercise(index, "reps", Number.parseInt(e.target.value))}
                      className="bg-background/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Weight (lbs)</Label>
                    <Input
                      type="number"
                      value={exercise.weight}
                      onChange={(e) => updateExercise(index, "weight", Number.parseInt(e.target.value))}
                      className="bg-background/50"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Button onClick={saveWorkout} className="w-full" size="lg">
            Save Workout
          </Button>
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}
