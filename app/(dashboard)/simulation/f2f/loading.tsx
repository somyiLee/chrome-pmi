import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function Loading() {
  return (
    <div className="min-h-screen">
      {/* Header Skeleton */}
      <div className="border-b border-border bg-card/50 px-6 py-4">
        <div className="h-6 w-48 bg-secondary/50 rounded animate-pulse mb-2" />
        <div className="h-4 w-72 bg-secondary/30 rounded animate-pulse" />
      </div>

      <div className="p-6 space-y-6">
        {/* Scenario Selector Skeleton */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary/50 animate-pulse" />
              <div>
                <div className="h-5 w-48 bg-secondary/50 rounded animate-pulse mb-2" />
                <div className="h-4 w-64 bg-secondary/30 rounded animate-pulse" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="p-4 rounded-lg border border-border bg-secondary/20">
                  <div className="h-5 w-16 bg-secondary/50 rounded animate-pulse mb-3" />
                  <div className="h-4 w-full bg-secondary/40 rounded animate-pulse mb-2" />
                  <div className="h-3 w-3/4 bg-secondary/30 rounded animate-pulse" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Parameters Panel Skeleton */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="h-5 w-32 bg-secondary/50 rounded animate-pulse" />
            </CardHeader>
            <CardContent className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between">
                    <div className="h-4 w-24 bg-secondary/40 rounded animate-pulse" />
                    <div className="h-4 w-16 bg-secondary/40 rounded animate-pulse" />
                  </div>
                  <div className="h-2 w-full bg-secondary/30 rounded animate-pulse" />
                </div>
              ))}
              <div className="pt-4 border-t border-border">
                <div className="h-10 w-full bg-cyan-600/30 rounded animate-pulse" />
              </div>
            </CardContent>
          </Card>

          {/* Results Panel Skeleton */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="h-5 w-40 bg-secondary/50 rounded animate-pulse" />
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-secondary/30 rounded-lg p-3">
                      <div className="h-3 w-16 bg-secondary/40 rounded animate-pulse mb-2" />
                      <div className="h-6 w-20 bg-secondary/50 rounded animate-pulse" />
                    </div>
                  ))}
                </div>
                <div className="h-20 bg-secondary/20 rounded-lg animate-pulse" />
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="h-5 w-36 bg-secondary/50 rounded animate-pulse" />
              </CardHeader>
              <CardContent>
                <div className="h-[280px] bg-secondary/20 rounded animate-pulse" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
