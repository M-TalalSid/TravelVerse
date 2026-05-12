'use client'

import { useScrollReveal } from '@/hooks/use-scroll-reveal'
import { cn } from '@/lib/utils'

type RevealAnimation = 'fade-up' | 'fade-in' | 'scale-in' | 'fade-left' | 'fade-right'

interface ScrollRevealProps {
  children: React.ReactNode
  animation?: RevealAnimation
  /** Delay in ms before the animation starts after becoming visible */
  delay?: number
  /** Duration in ms */
  duration?: number
  className?: string
  /** Stagger children by this many ms each */
  stagger?: number
  /** Index for stagger calculation (used by parent) */
  index?: number
}

const animationStyles: Record<RevealAnimation, { hidden: React.CSSProperties; visible: React.CSSProperties }> = {
  'fade-up': {
    hidden: { opacity: 0, transform: 'translateY(24px)' },
    visible: { opacity: 1, transform: 'translateY(0)' },
  },
  'fade-in': {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  'scale-in': {
    hidden: { opacity: 0, transform: 'scale(0.95)' },
    visible: { opacity: 1, transform: 'scale(1)' },
  },
  'fade-left': {
    hidden: { opacity: 0, transform: 'translateX(-24px)' },
    visible: { opacity: 1, transform: 'translateX(0)' },
  },
  'fade-right': {
    hidden: { opacity: 0, transform: 'translateX(24px)' },
    visible: { opacity: 1, transform: 'translateX(0)' },
  },
}

export function ScrollReveal({
  children,
  animation = 'fade-up',
  delay = 0,
  duration = 600,
  className,
  index = 0,
  stagger = 0,
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal()
  const styles = animationStyles[animation]
  const totalDelay = delay + index * stagger

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        ...(isVisible ? styles.visible : styles.hidden),
        transition: `opacity ${duration}ms cubic-bezier(0.23, 1, 0.32, 1) ${totalDelay}ms, transform ${duration}ms cubic-bezier(0.23, 1, 0.32, 1) ${totalDelay}ms`,
        willChange: isVisible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  )
}
