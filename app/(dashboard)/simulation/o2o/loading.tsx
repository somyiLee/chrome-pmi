import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function Loading() {
  return (
    <div className="min-h-screen">
      {/* Header Skeleton */}
      <div className="border-b border-border bg-card/50 px-6 py-4">
        <div className="h-7 w-48 bg-secondary/50 rounded animate-pulse" />
        <div className="h-4 w-72 bg-secondary/30 rounded animate-pulse mt-2" />
      </div>

      <div className="p-6 space-y-6">
        {/* Scenario Selector Skeleton */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary/50 rounded-lg animate-pulse" />
              <div>
                <div className="h-5 w-64 bg-secondary/50 rounded animate-pulse" />
                <div className="h-4 w-48 bg-secondary/30 rounded animate-pulse mt-1" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="p-4 rounded-lg border border-border bg-secondary/30">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-secondary/50 rounded animate-pulse" />
                    <div className="w-12 h-5 bg-secondary/50 rounded animate-pulse" />
                  </div>
                  <div className="h-4 w-full bg-secondary/50 rounded animate-pulse mb-1" />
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
              <div className="h-5 w-36 bg-secondary/50 rounded animate-pulse" />
            </CardHeader>
            <CardContent className="space-y-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between">
                    <div className="h-4 w-24 bg-secondary/50 rounded animate-pulse" />
                    <div className="h-4 w-16 bg-secondary/50 rounded animate-pulse" />
                  </div>
                  <div className="h-2 w-full bg-secondary/30 rounded animate-pulse" />
                </div>
              ))}
              <div className="pt-4 border-t border-border space-y-2">
                <div className="h-10 w-full bg-cyan-500/20 rounded animate-pulse" />
                <div className="flex gap-2">
                  <div className="h-8 flex-1 bg-secondary/30 rounded animate-pulse" />
                  <div className="h-8 flex-1 bg-secondary/30 rounded animate-pulse" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Panel Skeleton */}
          <div className="lg:col-span-2 space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="bg-card border-border">
                  <CardContent className="p-4">
                    <div className="h-4 w-20 bg-secondary/50 rounded animate-pulse mb-2" />
                    <div className="h-6 w-16 bg-secondary/50 rounded animate-pulse" />
                    <div className="h-3 w-24 bg-secondary/30 rounded animate-pulse mt-1" />
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-3">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="bg-card border-border">
                  <CardContent className="p-4 flex flex-col items-center">
                    <div className="w-5 h-5 bg-secondary/50 rounded animate-pulse mb-2" />
                    <div className="h-4 w-16 bg-secondary/50 rounded animate-pulse mb-1" />
                    <div className="h-6 w-20 bg-secondary/50 rounded animate-pulse" />
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Chart Skeleton */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <div className="h-5 w-40 bg-secondary/50 rounded animate-pulse" />
              </CardHeader>
              <CardContent>
                <div className="h-[240px] bg-secondary/20 rounded animate-pulse" />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
