"use client"

import { PortalHeader } from "@/components/portal/header"
import { KPIStrip, type KPISection } from "@/components/portal/kpi-strip"
import { TrendChart } from "@/components/portal/trend-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts"
import { Smartphone, Users, TrendingUp, DollarSign, Target, Zap } from "lucide-react"

// Palantir-style colors for charts
const CHART_COLORS = {
  primary: "#22d3ee", // cyan-400
  secondary: "#a3a3a3", // neutral-400
  positive: "#4ade80", // green-400
  warning: "#facc15", // yellow-400
  negative: "#f87171", // red-400
  purple: "#c084fc", // purple-400
  grid: "#333333",
  axis: "#737373",
}

const kpiSections: KPISection[] = [
  {
    title: "Revenue",
    titleKo: "매출",
    icon: <DollarSign className="w-4 h-4 text-green-400" />,
    color: "border-green-500/30",
    items: [
      { label: "O2O Revenue", value: "₩3.2B", change: 12.5, status: "positive" as const },
      { label: "Avg Ticket", value: "₩24,200", change: 3.2, status: "positive" as const },
      { label: "Revenue/User", value: "₩10,256", change: 5.8, status: "positive" as const },
    ],
  },
  {
    title: "User Metrics",
    titleKo: "사용자 지표",
    icon: <Users className="w-4 h-4 text-cyan-400" />,
    color: "border-cyan-500/30",
    items: [
      { label: "Active Users", value: "312K", change: 15.2, status: "positive" as const },
      { label: "MAU", value: "185K", change: 18.3, status: "positive" as const },
      { label: "DAU", value: "42K", change: 22.1, status: "positive" as const },
    ],
  },
  {
    title: "Engagement",
    titleKo: "참여도",
    icon: <Zap className="w-4 h-4 text-amber-400" />,
    color: "border-amber-500/30",
    items: [
      { label: "Order Frequency", value: "2.4/mo", change: 5.8, status: "positive" as const },
      { label: "Session Duration", value: "4.2min", change: 8.5, status: "positive" as const },
      { label: "O2O Retention", value: "71.2%", change: 2.8, status: "positive" as const },
    ],
  },
  {
    title: "Economics",
    titleKo: "수익성",
    icon: <Target className="w-4 h-4 text-purple-400" />,
    color: "border-purple-500/30",
    items: [
      { label: "CAC", value: "₩8,500", change: -12.3, status: "positive" as const },
      { label: "LTV", value: "₩142K", change: 8.5, status: "positive" as const },
      { label: "LTV/CAC", value: "16.7x", change: 23.5, status: "positive" as const },
    ],
  },
]

const ordersByHour = [
  { hour: "06", orders: 120 },
  { hour: "08", orders: 450 },
  { hour: "10", orders: 680 },
  { hour: "12", orders: 890 },
  { hour: "14", orders: 720 },
  { hour: "16", orders: 580 },
  { hour: "18", orders: 920 },
  { hour: "20", orders: 750 },
  { hour: "22", orders: 380 },
]

const serviceTypes = [
  { name: "Standard Wash", value: 45, color: CHART_COLORS.primary },
  { name: "Premium Care", value: 28, color: CHART_COLORS.warning },
  { name: "Express", value: 18, color: CHART_COLORS.positive },
  { name: "Special Items", value: 9, color: CHART_COLORS.purple },
]

const conversionFunnel = [
  { stage: "App Opens", value: 100, users: "185K" },
  { stage: "Browse Services", value: 72, users: "133K" },
  { stage: "Add to Cart", value: 45, users: "83K" },
  { stage: "Checkout Start", value: 38, users: "70K" },
  { stage: "Order Complete", value: 32, users: "59K" },
]

const revenueData = Array.from({ length: 30 }, (_, i) => ({
  date: `${i + 1}`,
  value: 95 + Math.random() * 25 + i * 0.8,
  previous: 80 + Math.random() * 20 + i * 0.5,
}))

// User cohort retention data
const cohortRetention = [
  { cohort: "Jan", week1: 100, week2: 68, week3: 52, week4: 45, week8: 38, week12: 32 },
  { cohort: "Feb", week1: 100, week2: 71, week3: 55, week4: 48, week8: 41, week12: 35 },
  { cohort: "Mar", week1: 100, week2: 74, week3: 58, week4: 51, week8: 44, week12: 38 },
  { cohort: "Apr", week1: 100, week2: 72, week3: 56, week4: 49, week8: 42, week12: 36 },
]

// Subscription vs One-time
const subscriptionData = [
  { month: "1월", subscription: 680, oneTime: 1820 },
  { month: "2월", subscription: 750, oneTime: 1780 },
  { month: "3월", subscription: 820, oneTime: 1850 },
  { month: "4월", subscription: 910, oneTime: 1920 },
  { month: "5월", subscription: 980, oneTime: 1880 },
  { month: "6월", subscription: 1050, oneTime: 1950 },
]

// Regional distribution
const regionalData = [
  { region: "Seoul", users: 142000, revenue: 1420, growth: 18.5 },
  { region: "Gyeonggi", users: 89000, revenue: 820, growth: 22.3 },
  { region: "Busan", users: 38000, revenue: 380, growth: 15.2 },
  { region: "Incheon", users: 25000, revenue: 280, growth: 28.5 },
  { region: "Others", users: 18000, revenue: 300, growth: 12.8 },
]

export default function O2ORevenuePage() {
  return (
    <div className="min-h-screen">
      <PortalHeader
        title="O2O App-based Laundry"
        subtitle="비대면 O2O - Digital channel analytics and user behavior"
      />

      <div className="p-6 space-y-6">
        {/* KPI Sections */}
        <KPIStrip sections={kpiSections} />

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TrendChart
            title="Revenue Trend (Daily, ₩M)"
            data={revenueData}
            formatType="currency"
            showComparison
          />

          {/* Orders by Hour */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Orders by Hour</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ordersByHour}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={CHART_COLORS.grid}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="hour"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: CHART_COLORS.axis, fontSize: 10 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: CHART_COLORS.axis, fontSize: 10 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1a1a",
                        border: "1px solid #333",
                        borderRadius: "6px",
                        fontSize: "12px",
                        color: "#e5e5e5",
                      }}
                    />
                    <Bar dataKey="orders" fill={CHART_COLORS.primary} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Conversion Funnel */}
          <Card className="bg-card border-border lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Conversion Funnel</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {conversionFunnel.map((stage, index) => (
                <div key={stage.stage} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{stage.stage}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">{stage.users}</span>
                      <span className="font-mono font-medium">{stage.value}%</span>
                    </div>
                  </div>
                  <Progress
                    value={stage.value}
                    className={cn(
                      "h-2",
                      index === conversionFunnel.length - 1 && "[&>div]:bg-[var(--color-positive)]"
                    )}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Service Type Distribution */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Service Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[160px] w-full overflow-hidden">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={serviceTypes}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {serviceTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a1a1a",
                        border: "1px solid #333",
                        borderRadius: "6px",
                        fontSize: "12px",
                        color: "#e5e5e5",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {serviceTypes.map((type) => (
                  <div key={type.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: type.color }}
                      />
                      <span className="text-muted-foreground">{type.name}</span>
                    </div>
                    <span className="font-mono">{type.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 3 - Subscription & Regional */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subscription vs One-time */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Subscription vs One-time Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full overflow-hidden">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={subscriptionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={CHART_COLORS.positive} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={CHART_COLORS.positive} stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorOne" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px", color: "#e5e5e5" }}
                    />
                    <Area type="monotone" dataKey="subscription" name="Subscription" stroke={CHART_COLORS.positive} strokeWidth={2} fill="url(#colorSub)" />
                    <Area type="monotone" dataKey="oneTime" name="One-time" stroke={CHART_COLORS.primary} strokeWidth={2} fill="url(#colorOne)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-center gap-6 mt-3">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-0.5" style={{ backgroundColor: CHART_COLORS.positive }} />
                  <span className="text-muted-foreground">Subscription</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-0.5" style={{ backgroundColor: CHART_COLORS.primary }} />
                  <span className="text-muted-foreground">One-time</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Regional Distribution */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Regional Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {regionalData.map((region) => (
                  <div key={region.region} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-foreground">{region.region}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-muted-foreground">{(region.users / 1000).toFixed(0)}K users</span>
                        <span className="text-xs font-mono text-[var(--color-positive)]">+{region.growth}%</span>
                        <span className="font-mono font-medium">₩{region.revenue}M</span>
                      </div>
                    </div>
                    <Progress value={(region.users / 142000) * 100} className="h-1.5" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cohort Retention Table */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Cohort Retention Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-muted-foreground font-medium">Cohort</th>
                    <th className="text-center py-2 px-3 text-muted-foreground font-medium">Week 1</th>
                    <th className="text-center py-2 px-3 text-muted-foreground font-medium">Week 2</th>
                    <th className="text-center py-2 px-3 text-muted-foreground font-medium">Week 3</th>
                    <th className="text-center py-2 px-3 text-muted-foreground font-medium">Week 4</th>
                    <th className="text-center py-2 px-3 text-muted-foreground font-medium">Week 8</th>
                    <th className="text-center py-2 px-3 text-muted-foreground font-medium">Week 12</th>
                  </tr>
                </thead>
                <tbody>
                  {cohortRetention.map((row) => (
                    <tr key={row.cohort} className="border-b border-border/50">
                      <td className="py-2 px-3 font-medium">{row.cohort} 2025</td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: `rgba(34, 211, 238, ${row.week1 / 100})` }}>
                          {row.week1}%
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: `rgba(34, 211, 238, ${row.week2 / 100})` }}>
                          {row.week2}%
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: `rgba(34, 211, 238, ${row.week3 / 100})` }}>
                          {row.week3}%
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: `rgba(34, 211, 238, ${row.week4 / 100})` }}>
                          {row.week4}%
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: `rgba(34, 211, 238, ${row.week8 / 100})` }}>
                          {row.week8}%
                        </span>
                      </td>
                      <td className="py-2 px-3 text-center">
                        <span className="px-2 py-0.5 rounded text-xs font-mono" style={{ backgroundColor: `rgba(34, 211, 238, ${row.week12 / 100})` }}>
                          {row.week12}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
