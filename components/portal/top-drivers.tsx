"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Sparkles } from "lucide-react"

interface Driver {
  description: string
  impact: string
  direction: "positive" | "negative"
  metric: string
}

interface TopDriversProps {
  drivers: Driver[]
}

export function TopDrivers({ drivers }: TopDriversProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-accent" />
          Top Drivers (MoM)
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        {drivers.map((driver, index) => (
          <div
            key={index}
            className="flex items-start gap-3 p-3 rounded-md bg-secondary/30 border border-border"
          >
            <div
              className={cn(
                "p-1.5 rounded",
                driver.direction === "positive"
                  ? "bg-[var(--color-positive)]/10"
                  : "bg-[var(--color-negative)]/10"
              )}
            >
              {driver.direction === "positive" ? (
                <TrendingUp className="w-4 h-4 text-[var(--color-positive)]" />
              ) : (
                <TrendingDown className="w-4 h-4 text-[var(--color-negative)]" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">{driver.description}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">{driver.metric}</span>
                <span
                  className={cn(
                    "text-xs font-medium",
                    driver.direction === "positive"
                      ? "text-[var(--color-positive)]"
                      : "text-[var(--color-negative)]"
                  )}
                >
                  {driver.impact}
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
