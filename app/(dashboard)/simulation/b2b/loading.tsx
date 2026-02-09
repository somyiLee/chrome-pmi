import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function B2BSimulationLoading() {
  return (
    <div className="min-h-screen">
      {/* Header Skeleton */}
      <div className="border-b border-border bg-card/50 p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-7 w-48 bg-secondary/50 rounded animate-pulse" />
            <div className="h-4 w-72 bg-secondary/30 rounded animate-pulse" />
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Scenario Selector Skeleton */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-amber-500/10 rounded-lg animate-pulse" />
              <div className="space-y-2">
                <div className="h-4 w-56 bg-secondary/50 rounded animate-pulse" />
                <div className="h-3 w-80 bg-secondary/30 rounded animate-pulse" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="p-4 rounded-lg border border-border bg-secondary/20">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-secondary/50 rounded animate-pulse" />
                    <div className="w-12 h-5 bg-secondary/50 rounded animate-pulse" />
                  </div>
                  <div className="h-4 w-3/4 bg-secondary/50 rounded animate-pulse mb-2" />
                  <div className="h-3 w-full bg-secondary/30 rounded animate-pulse" />
                  <div className="h-3 w-2/3 bg-secondary/30 rounded animate-pulse mt-1" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Parameters Skeleton */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-amber-500/30 rounded animate-pulse" />
                <div className="h-4 w-32 bg-secondary/50 rounded animate-pulse" />
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between">
                    <div className="h-3 w-24 bg-secondary/30 rounded animate-pulse" />
                    <div className="h-4 w-16 bg-secondary/50 rounded animate-pulse" />
                  </div>
                  <div className="h-2 w-full bg-secondary/30 rounded animate-pulse" />
                </div>
              ))}
              <div className="pt-4 border-t border-border space-y-2">
                <div className="h-10 w-full bg-amber-500/20 rounded animate-pulse" />
                <div className="h-10 w-full bg-secondary/30 rounded animate-pulse" />
              </div>
            </CardContent>
          </Card>

          {/* Results Skeleton */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="h-4 w-48 bg-secondary/50 rounded animate-pulse" />
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-secondary/30 rounded-lg p-3 space-y-2">
                      <div className="h-3 w-16 bg-secondary/50 rounded animate-pulse" />
                      <div className="h-6 w-20 bg-secondary/50 rounded animate-pulse" />
                      <div className="h-2 w-12 bg-secondary/30 rounded animate-pulse" />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-4 p-4 bg-amber-500/5 rounded-lg">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="text-center space-y-2">
                      <div className="h-3 w-16 bg-secondary/30 rounded animate-pulse mx-auto" />
                      <div className="h-6 w-20 bg-amber-500/20 rounded animate-pulse mx-auto" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="h-4 w-36 bg-secondary/50 rounded animate-pulse" />
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-secondary/20 rounded animate-pulse" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
