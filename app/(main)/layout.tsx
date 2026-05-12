import { Navbar } from "@/components/navigation/navbar"
import { PageTransition } from "@/components/ui/page-transition"

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      <PageTransition>{children}</PageTransition>
    </>
  )
}
