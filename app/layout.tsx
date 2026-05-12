import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { AuthProvider } from '@/lib/auth-context'
import { JSX, Suspense } from 'react'
import { Footer } from '@/components/layout/footer'
import './globals.css'

export const metadata: Metadata = {
  title:
    'TravelVerse - All-In-One Gateway For Travel Guidance, Fitness & Learning',
  description:
    'Connect With Your All-In-One Gateway For Travel Guidance, Fitness & Learning',

  keywords: [
    'social media',
    'fitness',
    'travel',
    'learning',
    'communities',
    'niche social network',
  ],
  authors: [{ name: 'TravelVerse', url: 'https://travelverse.app' }],
  creator: 'TravelVerse Team',
  publisher: 'TravelVerse',
  openGraph: {
    title:
      'TravelVerse - All-In-One Gateway For Travel Guidance, Fitness & Learning',
    description:
      'Connect With Your All-In-One Gateway For Travel Guidance, Fitness & Learning',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1a1a1a',
  colorScheme: 'light dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>): JSX.Element {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`font-sans antialiased ${GeistSans.variable} ${GeistMono.variable}`}
      >
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <AuthProvider>
              <div className="min-h-screen flex flex-col">
                <a
                  href="#main-content"
                  className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-accent-foreground focus:font-medium focus:shadow-lg focus:outline-none"
                >
                  Skip to main content
                </a>
                <main id="main-content" className="flex-1">{children}</main>
                <Footer />
              </div>
            </AuthProvider>
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
