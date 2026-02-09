"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"

// Palantir-style colors for charts
const CHART_COLORS = {
  primary: "#22d3ee", // cyan-400
  secondary: "#a3a3a3", // neutral-400
  positive: "#4ade80", // green-400
  warning: "#facc15", // yellow-400
  negative: "#f87171", // red-400
  grid: "#333333",
  axis: "#737373",
}

type FormatType = "currency" | "number" | "percent" | "customers"

interface TrendChartProps {
  title: string
  data: { date: string; value: number; previous?: number }[]
  formatType?: FormatType
  showComparison?: boolean
}

const formatters: Record<FormatType, (value: number) => string> = {
  currency: (v) => `₩${v.toFixed(0)}M`,
  number: (v) => v.toLocaleString(),
  percent: (v) => `${v.toFixed(1)}%`,
  customers: (v) => `${v.toFixed(0)}K`,
}

export function TrendChart({
  title,
  data,
  formatType = "number",
  showComparison = false,
}: TrendChartProps) {
  const valueFormatter = formatters[formatType]
  return (
    <Card className="bg-card border-border h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-[200px] w-full overflow-hidden">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorPrevious" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={CHART_COLORS.secondary} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={CHART_COLORS.secondary} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={CHART_COLORS.grid}
                vertical={false}
              />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: CHART_COLORS.axis, fontSize: 10 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: CHART_COLORS.axis, fontSize: 10 }}
                tickFormatter={valueFormatter}
                dx={-10}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #333",
                  borderRadius: "6px",
                  fontSize: "12px",
                  color: "#e5e5e5",
                }}
                labelStyle={{ color: "#e5e5e5" }}
                formatter={(value: number) => [valueFormatter(value), ""]}
              />
              {showComparison && (
                <Area
                  type="monotone"
                  dataKey="previous"
                  stroke={CHART_COLORS.secondary}
                  strokeWidth={1}
                  strokeDasharray="4 4"
                  fill="url(#colorPrevious)"
                />
              )}
              <Area
                type="monotone"
                dataKey="value"
                stroke={CHART_COLORS.primary}
                strokeWidth={2}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
