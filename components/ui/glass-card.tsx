import * as React from "react"
import { cn } from "@/lib/utils"

const GlassCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    hover?: boolean
    variant?: "default" | "subtle" | "strong"
  }
>(({ className, hover = false, variant = "default", ...props }, ref) => {
  const variantClasses = {
    default: "glass",
    subtle: "glass-subtle",
    strong: "glass-strong",
  }

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-2xl border shadow-lg transition-all duration-500 animate-scale-in",
        "p-4 sm:p-5 md:p-6 lg:p-8",
        variantClasses[variant],
        hover && "glass-hover cursor-pointer",
        variant === "default" && "border-border/20",
        variant === "subtle" && "border-border/15",
        variant === "strong" && "border-border/25",
        className,
      )}
      {...props}
    />
  )
})
GlassCard.displayName = "GlassCard"

const GlassCardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col space-y-2 sm:space-y-3 pb-3 sm:pb-4", className)} {...props} />
  ),
)
GlassCardHeader.displayName = "GlassCardHeader"

const GlassCardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "text-xl sm:text-2xl md:text-3xl font-semibold leading-tight tracking-tight text-card-foreground text-balance",
        className,
      )}
      {...props}
    />
  ),
)
GlassCardTitle.displayName = "GlassCardTitle"

const GlassCardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed text-pretty", className)}
      {...props}
    />
  ),
)
GlassCardDescription.displayName = "GlassCardDescription"

const GlassCardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("pt-0", className)} {...props} />,
)
GlassCardContent.displayName = "GlassCardContent"

const GlassCardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center pt-4 sm:pt-5 md:pt-6", className)} {...props} />
  ),
)
GlassCardFooter.displayName = "GlassCardFooter"

export { GlassCard, GlassCardHeader, GlassCardFooter, GlassCardTitle, GlassCardDescription, GlassCardContent }
