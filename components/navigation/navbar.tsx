"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Home, Users, Trophy, User, Search, Bell, Menu, X, LogOut, Settings, LayoutDashboard } from "lucide-react"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { user, signOut, loading } = useAuth()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMenuOpen])

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/communities", label: "Communities", icon: Users },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/discover", label: "Discover", icon: Search },
  ]

  /** Check if a nav item is the active route (M7) */
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          scrolled || isMenuOpen
            ? 'glass-strong border-b border-border/20 shadow-lg'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-accent rounded-xl flex items-center justify-center shadow-lg border border-accent/20 glass-subtle transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                <span className="text-accent-foreground font-bold text-sm drop-shadow-sm">TV</span>
              </div>
              <span className="font-bold text-xl text-foreground group-hover:text-accent transition-colors duration-300">
                TravelVerse
              </span>
            </Link>

            {/* Desktop Navigation with active route indicator (M7) */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`relative flex items-center space-x-2 transition-all duration-300 btn-glass ${
                      isActive(item.href)
                        ? 'text-accent bg-accent/10'
                        : 'hover:bg-accent/10 hover:text-accent'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                    {/* Active indicator dot */}
                    {isActive(item.href) && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full" />
                    )}
                  </Button>
                </Link>
              ))}
            </div>

            {/* Right side actions */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:flex hover:bg-accent/10 hover:text-accent btn-glass min-w-[44px] min-h-[44px]"
              >
                <Search className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="hidden sm:flex hover:bg-accent/10 hover:text-accent btn-glass relative min-w-[44px] min-h-[44px]"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-pulse"></span>
              </Button>
              <ThemeToggle />

              {/* Authentication-aware user menu */}
              {loading ? (
                <div className="w-8 h-8 rounded-full skeleton" />
              ) : user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full glass-hover">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.image || "/placeholder.svg"} alt={user.name} />
                        <AvatarFallback>{user.name?.[0] || "U"}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 glass-strong border-border/30" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/profile">
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/achievements">
                        <Trophy className="mr-2 h-4 w-4" />
                        <span>Achievements</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/settings">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={signOut}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" className="hover:bg-accent/10 hover:text-accent" asChild>
                    <Link href="/auth/signin">Sign In</Link>
                  </Button>
                  <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                    <Link href="/auth/signup">Sign Up</Link>
                  </Button>
                </div>
              )}

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden hover:bg-accent/10 btn-glass transition-all duration-300 min-w-[44px] min-h-[44px]"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <div className="relative w-4 h-4">
                  <Menu
                    className={`w-4 h-4 absolute transition-all duration-300 ${isMenuOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"}`}
                  />
                  <X
                    className={`w-4 h-4 absolute transition-all duration-300 ${isMenuOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"}`}
                  />
                </div>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Slide-in Drawer (H1) — rendered as portal-like overlay */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        className={`fixed top-16 right-0 bottom-0 z-40 w-72 glass-strong border-l border-border/20 shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full p-4 overflow-y-auto">
          {/* Nav items with active indicator (M7) */}
          <div className="flex flex-col space-y-1">
            {navItems.map((item, index) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start flex items-center space-x-3 min-h-[48px] transition-all duration-200 ${
                    isActive(item.href)
                      ? 'bg-accent/15 text-accent border-l-2 border-accent rounded-l-none'
                      : 'hover:bg-accent/10 hover:text-accent'
                  }`}
                  style={{
                    opacity: isMenuOpen ? 1 : 0,
                    transform: isMenuOpen ? 'translateX(0)' : 'translateX(20px)',
                    transition: `opacity 300ms ${index * 50}ms, transform 300ms ${index * 50}ms`,
                  }}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-base">{item.label}</span>
                </Button>
              </Link>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-border/20 my-4" />

          {/* Utility links */}
          <div className="flex flex-col space-y-1">
            <Button
              variant="ghost"
              className="w-full justify-start flex items-center space-x-3 min-h-[48px] hover:bg-accent/10 hover:text-accent"
            >
              <Search className="w-5 h-5" />
              <span className="text-base">Search</span>
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start flex items-center space-x-3 min-h-[48px] hover:bg-accent/10 hover:text-accent relative"
            >
              <Bell className="w-5 h-5" />
              <span className="text-base">Notifications</span>
              <span className="ml-auto w-2 h-2 bg-accent rounded-full animate-pulse" />
            </Button>
          </div>

          {/* Bottom auth section */}
          {!user && (
            <>
              <div className="border-t border-border/20 my-4" />
              <div className="flex flex-col space-y-2 mt-auto">
                <Button variant="outline" className="w-full min-h-[48px]" asChild>
                  <Link href="/auth/signin">Sign In</Link>
                </Button>
                <Button className="w-full min-h-[48px] bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                  <Link href="/auth/signup">Sign Up</Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}
