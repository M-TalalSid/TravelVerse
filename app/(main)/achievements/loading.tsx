import { CardGridSkeleton } from "@/components/ui/loading-skeletons"

export default function Loading() {
  return (
    <div className="min-h-screen">
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <CardGridSkeleton count={6} />
        </div>
      </div>
    </div>
  )
}
