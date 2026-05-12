import { cn } from "@/lib/utils"

interface PageShellProps {
  children: React.ReactNode
  /** Maximum content width. Defaults to "6xl". */
  maxWidth?: "4xl" | "5xl" | "6xl" | "7xl"
  /** Additional class names on the outer wrapper */
  className?: string
}

const maxWidthMap = {
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl",
  "7xl": "max-w-7xl",
}

/**
 * Shared page shell that provides consistent spacing, width, and structure.
 * Used inside the (main) route group where <Navbar /> is already provided by the layout.
 *
 * @example
 * <PageShell maxWidth="6xl">
 *   <h1>Dashboard</h1>
 *   ...
 * </PageShell>
 */
export function PageShell({ children, maxWidth = "6xl", className }: PageShellProps) {
  return (
    <div className="min-h-screen">
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className={cn(maxWidthMap[maxWidth], "mx-auto space-y-8", className)}>
          {children}
        </div>
      </main>
    </div>
  )
}
