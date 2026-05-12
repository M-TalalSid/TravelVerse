"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { GlassCard, GlassCardContent, GlassCardHeader, GlassCardTitle } from "@/components/ui/glass-card"
import { Badge } from "@/components/ui/badge"
import { Bot, Send, Lightbulb, HelpCircle } from "lucide-react"

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

export function AITutor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hello! I'm your AI study companion. I can help you with explanations, practice problems, study strategies, and more. What would you like to learn about today?",
      isUser: false,
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const sendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: getAIResponse(inputMessage),
        isUser: false,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const getAIResponse = (input: string): string => {
    // Simple mock responses - in a real app, this would connect to an AI service
    const responses = [
      "That's a great question! Let me break this down for you step by step...",
      "I can help you understand this concept better. Here's a simple explanation...",
      "Let's approach this problem systematically. First, we need to identify...",
      "This is a common area where students need extra practice. Here's what I recommend...",
      "Excellent! You're thinking about this the right way. To build on that idea...",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const quickQuestions = [
    "Explain photosynthesis",
    "Help with calculus derivatives",
    "Study tips for exams",
    "Practice coding problems",
  ]

  return (
    <div className="space-y-6">
      {/* AI Tutor Header */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-purple-500" />
            AI Study Companion
            <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">Beta</Badge>
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10">
            <Avatar className="w-12 h-12 border-2 border-purple-500/50">
              <AvatarFallback className="bg-gradient-to-br from-purple-500 to-blue-500 text-white">
                <Bot className="w-6 h-6" />
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold text-card-foreground">AI Tutor</div>
              <div className="text-sm text-muted-foreground">Ready to help you learn and grow</div>
            </div>
          </div>
        </GlassCardContent>
      </GlassCard>

      {/* Chat Interface */}
      <GlassCard>
        <GlassCardContent className="p-0">
          {/* Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex gap-3 ${message.isUser ? "justify-end" : "justify-start"}`}>
                {!message.isUser && (
                  <Avatar className="w-8 h-8 border border-purple-500/50">
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-blue-500 text-white text-xs">
                      <Bot className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                )}

                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    message.isUser ? "bg-primary text-primary-foreground" : "bg-muted/30 text-card-foreground"
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <div className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>

                {message.isUser && (
                  <Avatar className="w-8 h-8 border border-primary/50">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-white text-xs">
                      U
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 justify-start">
                <Avatar className="w-8 h-8 border border-purple-500/50">
                  <AvatarFallback className="bg-gradient-to-br from-purple-500 to-blue-500 text-white text-xs">
                    <Bot className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="bg-muted/30 text-card-foreground px-4 py-2 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-current rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-current rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-white/20 p-4">
            <div className="flex gap-2">
              <Input
                placeholder="Ask me anything about your studies..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                className="bg-background/50"
              />
              <Button onClick={sendMessage} disabled={!inputMessage.trim() || isTyping}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </GlassCardContent>
      </GlassCard>

      {/* Quick Questions */}
      <GlassCard>
        <GlassCardHeader>
          <GlassCardTitle className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-primary" />
            Quick Questions
          </GlassCardTitle>
        </GlassCardHeader>
        <GlassCardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {quickQuestions.map((question, index) => (
              <Button
                key={index}
                variant="outline"
                className="justify-start bg-background/50 hover:bg-background/70"
                onClick={() => setInputMessage(question)}
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                {question}
              </Button>
            ))}
          </div>
        </GlassCardContent>
      </GlassCard>
    </div>
  )
}
