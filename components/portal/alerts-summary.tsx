"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { AlertTriangle, AlertCircle, Info, ChevronRight, Clock } from "lucide-react"

interface Alert {
  id: string
  title: string
  description: string
  severity: "critical" | "warning" | "info"
  timestamp: string
  metric?: string
  value?: string
}

interface AlertsSummaryProps {
  alerts: Alert[]
}

export function AlertsSummary({ alerts }: AlertsSummaryProps) {
  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case "critical":
        return {
          icon: AlertCircle,
          color: "text-[var(--color-negative)]",
          bg: "bg-[var(--color-negative)]/10",
          border: "border-[var(--color-negative)]/30",
        }
      case "warning":
        return {
          icon: AlertTriangle,
          color: "text-[var(--color-warning)]",
          bg: "bg-[var(--color-warning)]/10",
          border: "border-[var(--color-warning)]/30",
        }
      default:
        return {
          icon: Info,
          color: "text-[var(--color-info)]",
          bg: "bg-[var(--color-info)]/10",
          border: "border-[var(--color-info)]/30",
        }
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[var(--color-warning)]" />
            Alerts & Anomalies
          </CardTitle>
          <Link href="/alerts" className="text-xs text-accent flex items-center hover:underline">
            View All
            <ChevronRight className="w-3 h-3 ml-1" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-2">
        {alerts.length === 0 ? (
          <div className="text-center py-4 text-muted-foreground text-sm">
            No active alerts
          </div>
        ) : (
          alerts.slice(0, 4).map((alert) => {
            const config = getSeverityConfig(alert.severity)
            const Icon = config.icon

            return (
              <Link
                key={alert.id}
                href={`/alerts/${alert.id}`}
                className={cn(
                  "block p-3 rounded-md border transition-colors hover:bg-secondary/50",
                  config.bg,
                  config.border
                )}
              >
                <div className="flex items-start gap-3">
                  <Icon className={cn("w-4 h-4 mt-0.5 shrink-0", config.color)} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-foreground truncate">
                        {alert.title}
                      </span>
                      {alert.value && (
                        <Badge variant="outline" className="text-[10px] shrink-0">
                          {alert.value}
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                      {alert.description}
                    </p>
                    <div className="flex items-center gap-1 mt-1.5 text-[10px] text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {alert.timestamp}
                    </div>
                  </div>
                </div>
              </Link>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
