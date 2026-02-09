"use client"

import React from "react"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronRight, TrendingUp, TrendingDown } from "lucide-react"

interface RevenueMetric {
  label: string
  value: string
  change?: number
}

interface RevenueStreamCardProps {
  title: string
  titleKo: string
  href: string
  status: "healthy" | "warning" | "critical"
  metrics: RevenueMetric[]
  icon: React.ReactNode
}

export function RevenueStreamCard({
  title,
  titleKo,
  href,
  status,
  metrics,
  icon,
}: RevenueStreamCardProps) {
  const getStatusConfig = () => {
    switch (status) {
      case "healthy":
        return {
          color: "bg-[var(--color-positive)]/10 text-[var(--color-positive)] border-[var(--color-positive)]/20",
          label: "Healthy",
        }
      case "warning":
        return {
          color: "bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)]/20",
          label: "Attention",
        }
      case "critical":
        return {
          color: "bg-[var(--color-negative)]/10 text-[var(--color-negative)] border-[var(--color-negative)]/20",
          label: "Critical",
        }
    }
  }

  const statusConfig = getStatusConfig()

  return (
    <Link href={href}>
      <Card className="bg-card border-border hover:border-accent/50 transition-colors cursor-pointer h-full">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-secondary rounded-md">
                {icon}
              </div>
              <div>
                <CardTitle className="text-base font-medium">{title}</CardTitle>
                <p className="text-xs text-muted-foreground">{titleKo}</p>
              </div>
            </div>
            <Badge variant="outline" className={cn("text-[10px]", statusConfig.color)}>
              {statusConfig.label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {metrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{metric.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium font-mono">{metric.value}</span>
                  {metric.change !== undefined && (
                    <span
                      className={cn(
                        "flex items-center text-[10px]",
                        metric.change >= 0 ? "text-[var(--color-positive)]" : "text-[var(--color-negative)]"
                      )}
                    >
                      {metric.change >= 0 ? (
                        <TrendingUp className="w-3 h-3 mr-0.5" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-0.5" />
                      )}
                      {Math.abs(metric.change)}%
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end mt-4 text-xs text-accent">
            <span>View Details</span>
            <ChevronRight className="w-3 h-3 ml-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
