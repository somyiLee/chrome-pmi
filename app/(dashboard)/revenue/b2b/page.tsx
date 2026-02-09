"use client"

import { PortalHeader } from "@/components/portal/header"
import { KPIStrip, type KPISection } from "@/components/portal/kpi-strip"
import { TrendChart } from "@/components/portal/trend-chart"
import { DataTable, StatusBadge, ChangeIndicator } from "@/components/portal/data-table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts"
import { Building2, DollarSign, Users, TrendingUp, Target, AlertTriangle } from "lucide-react"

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
    icon: <DollarSign className="w-4 h-4 text-amber-400" />,
    color: "border-amber-500/30",
    items: [
      { label: "B2B Revenue", value: "₩1.7B", change: -1.2, status: "negative" as const },
      { label: "Avg Contract", value: "₩6.2M", change: 2.3, status: "positive" as const },
      { label: "Revenue/Account", value: "₩5.99M", change: 1.8, status: "positive" as const },
    ],
  },
  {
    title: "Accounts",
    titleKo: "계정 관리",
    icon: <Building2 className="w-4 h-4 text-cyan-400" />,
    color: "border-cyan-500/30",
    items: [
      { label: "B2B Accounts", value: "284", change: 4.5, status: "positive" as const },
      { label: "New Accounts", value: "12", change: 20.0, status: "positive" as const },
      { label: "At-Risk Accounts", value: "8", change: 14.3, status: "warning" as const },
    ],
  },
  {
    title: "Retention",
    titleKo: "유지율",
    icon: <Users className="w-4 h-4 text-green-400" />,
    color: "border-green-500/30",
    items: [
      { label: "B2B Retention", value: "92%", change: -0.8, status: "warning" as const },
      { label: "NPS Score", value: "72", change: -3.0, status: "warning" as const },
      { label: "Churn Rate", value: "2.1%", change: 0.4, status: "negative" as const },
    ],
  },
  {
    title: "Pipeline",
    titleKo: "영업 파이프라인",
    icon: <Target className="w-4 h-4 text-purple-400" />,
    color: "border-purple-500/30",
    items: [
      { label: "Pipeline Value", value: "₩420M", change: 15.2, status: "positive" as const },
      { label: "Win Rate", value: "34%", change: 2.1, status: "positive" as const },
      { label: "Avg Deal Size", value: "₩35M", change: 8.5, status: "positive" as const },
    ],
  },
]

const accounts = [
  { id: "1", name: "Grand Hyatt Seoul", segment: "Hotel", status: "active", value: "₩48M", change: 3.2, volume: "12.5K", contract: "2025-12" },
  { id: "2", name: "Samsung Medical Center", segment: "Medical", status: "active", value: "₩38M", change: 5.8, volume: "8.2K", contract: "2026-06" },
  { id: "3", name: "SK Hynix Campus", segment: "Corporate", status: "active", value: "₩32M", change: 2.1, volume: "6.8K", contract: "2025-09" },
  { id: "4", name: "Lotte Hotel World", segment: "Hotel", status: "warning", value: "₩28M", change: -4.2, volume: "5.9K", contract: "2025-03" },
  { id: "5", name: "Asan Medical Center", segment: "Medical", status: "active", value: "₩25M", change: 1.8, volume: "5.2K", contract: "2026-03" },
  { id: "6", name: "LG Electronics HQ", segment: "Corporate", status: "active", value: "₩22M", change: 8.5, volume: "4.8K", contract: "2025-12" },
  { id: "7", name: "Marriott Dongdaemun", segment: "Hotel", status: "critical", value: "₩18M", change: -8.1, volume: "3.2K", contract: "2025-02" },
  { id: "8", name: "Severance Hospital", segment: "Medical", status: "active", value: "₩16M", change: 4.2, volume: "3.5K", contract: "2026-09" },
]

const columns = [
  { key: "name", header: "Account Name" },
  {
    key: "segment",
    header: "Segment",
    render: (item: typeof accounts[0]) => (
      <Badge variant="outline" className="text-[10px]">
        {item.segment}
      </Badge>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (item: typeof accounts[0]) => <StatusBadge status={item.status} />,
  },
  { key: "value", header: "Contract Value", align: "right" as const },
  {
    key: "change",
    header: "YoY",
    align: "right" as const,
    render: (item: typeof accounts[0]) => <ChangeIndicator value={item.change} />,
  },
  {
    key: "volume",
    header: "Items/Mo",
    align: "right" as const,
  },
  {
    key: "contract",
    header: "Renewal",
    align: "right" as const,
    render: (item: typeof accounts[0]) => {
      const date = new Date(item.contract)
      const now = new Date()
      const monthsUntil = (date.getFullYear() - now.getFullYear()) * 12 + (date.getMonth() - now.getMonth())
      return (
        <span className={monthsUntil < 3 ? "text-[var(--color-warning)]" : ""}>
          {item.contract}
        </span>
      )
    },
  },
]

const segmentData = [
  { name: "Hotel", value: 45, color: CHART_COLORS.primary },
  { name: "Medical", value: 32, color: CHART_COLORS.positive },
  { name: "Corporate", value: 23, color: CHART_COLORS.warning },
]

const revenueData = Array.from({ length: 12 }, (_, i) => ({
  date: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][i],
  value: 130 + Math.random() * 30 + (i < 6 ? i * 3 : (11 - i) * 2),
  previous: 120 + Math.random() * 25 + (i < 6 ? i * 2.5 : (11 - i) * 1.5),
}))

// Contract renewal timeline
const renewalTimeline = [
  { month: "Feb", count: 8, value: 145 },
  { month: "Mar", count: 12, value: 218 },
  { month: "Apr", count: 5, value: 89 },
  { month: "May", count: 15, value: 312 },
  { month: "Jun", count: 10, value: 186 },
  { month: "Jul", count: 7, value: 124 },
]

// Pipeline stages
const pipelineStages = [
  { stage: "Lead", count: 45, value: 680, conversion: 100 },
  { stage: "Qualified", count: 28, value: 520, conversion: 62 },
  { stage: "Proposal", count: 15, value: 380, conversion: 33 },
  { stage: "Negotiation", count: 8, value: 210, conversion: 18 },
  { stage: "Closed Won", count: 5, value: 145, conversion: 11 },
]

// Account health scores
const accountHealth = [
  { name: "Grand Hyatt Seoul", segment: "Hotel", health: 85, trend: "stable", revenue: 48, risk: "low" },
  { name: "Samsung Medical Center", segment: "Medical", health: 92, trend: "up", revenue: 38, risk: "low" },
  { name: "SK Hynix Campus", segment: "Corporate", health: 78, trend: "stable", revenue: 32, risk: "medium" },
  { name: "Lotte Hotel World", segment: "Hotel", health: 45, trend: "down", revenue: 28, risk: "high" },
  { name: "Asan Medical Center", segment: "Medical", health: 88, trend: "up", revenue: 25, risk: "low" },
  { name: "Marriott Dongdaemun", segment: "Hotel", health: 32, trend: "down", revenue: 18, risk: "critical" },
]

// Segment performance
const segmentPerformance = [
  { segment: "Hotel", accounts: 128, revenue: 765, yoy: -3.2, retention: 88.5, avgContract: 5.98 },
  { segment: "Medical", accounts: 89, revenue: 544, yoy: 5.8, retention: 95.2, avgContract: 6.11 },
  { segment: "Corporate", accounts: 67, revenue: 391, yoy: 2.1, retention: 93.8, avgContract: 5.84 },
]

const kpiData = [
  { label: "Total Revenue", value: "₩1.7B", change: -1.2, status: "negative" },
  { label: "Average Contract Value", value: "₩6.2M", change: 2.3, status: "positive" },
  { label: "Revenue Per Account", value: "₩5.99M", change: 1.8, status: "positive" },
]

export default function B2BRevenuePage() {
  return (
    <div className="min-h-screen">
      <PortalHeader
        title="B2B Corporate Services"
        subtitle="B2B 기업 - Hospitality, Medical, and Corporate accounts"
      />

      <div className="p-6 space-y-6">
        {/* KPI Sections */}
        <KPIStrip sections={kpiSections} />

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrendChart
              title="Monthly Revenue (₩M)"
              data={revenueData}
              formatType="currency"
              showComparison
            />
          </div>

          {/* Segment Distribution */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Revenue by Segment</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[160px] w-full overflow-hidden">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={segmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {segmentData.map((entry, index) => (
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
                {segmentData.map((type) => (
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

        {/* Segment Performance Table */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Segment Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 text-muted-foreground font-medium">Segment</th>
                    <th className="text-right py-2 px-3 text-muted-foreground font-medium">Accounts</th>
                    <th className="text-right py-2 px-3 text-muted-foreground font-medium">Revenue</th>
                    <th className="text-right py-2 px-3 text-muted-foreground font-medium">YoY</th>
                    <th className="text-right py-2 px-3 text-muted-foreground font-medium">Retention</th>
                    <th className="text-right py-2 px-3 text-muted-foreground font-medium">Avg Contract</th>
                  </tr>
                </thead>
                <tbody>
                  {segmentPerformance.map((seg) => (
                    <tr key={seg.segment} className="border-b border-border/50 hover:bg-secondary/30 cursor-pointer">
                      <td className="py-3 px-3 font-medium">{seg.segment}</td>
                      <td className="py-3 px-3 text-right font-mono">{seg.accounts}</td>
                      <td className="py-3 px-3 text-right font-mono">₩{seg.revenue}M</td>
                      <td className={`py-3 px-3 text-right font-mono ${seg.yoy >= 0 ? "text-[var(--color-positive)]" : "text-[var(--color-negative)]"}`}>
                        {seg.yoy >= 0 ? "+" : ""}{seg.yoy}%
                      </td>
                      <td className="py-3 px-3 text-right font-mono">{seg.retention}%</td>
                      <td className="py-3 px-3 text-right font-mono">₩{seg.avgContract}M</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Charts Row 2 - Pipeline & Renewals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales Pipeline */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Sales Pipeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {pipelineStages.map((stage, index) => (
                <div key={stage.stage} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{stage.stage}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-muted-foreground">{stage.count} deals</span>
                      <span className="font-mono font-medium">₩{stage.value}M</span>
                    </div>
                  </div>
                  <Progress
                    value={stage.conversion}
                    className={`h-2 ${index === pipelineStages.length - 1 ? "[&>div]:bg-[var(--color-positive)]" : ""}`}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Contract Renewals */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Renewals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] w-full overflow-hidden">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={renewalTimeline}>
                    <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                    <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                    <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px", color: "#e5e5e5" }}
                    />
                    <Bar yAxisId="left" dataKey="count" name="Contracts" fill={CHART_COLORS.primary} radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="right" dataKey="value" name="Value (₩M)" fill={CHART_COLORS.warning} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Account Health */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Account Health Monitor</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs bg-[var(--color-negative)]/20 text-[var(--color-negative)] border-[var(--color-negative)]/30">
                  2 Critical
                </Badge>
                <Badge variant="outline" className="text-xs bg-[var(--color-warning)]/20 text-[var(--color-warning)] border-[var(--color-warning)]/30">
                  1 High Risk
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {accountHealth.map((account) => (
                <div key={account.name} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{account.name}</span>
                      <Badge variant="outline" className="text-[10px]">{account.segment}</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">₩{account.revenue}M/mo</div>
                  </div>
                  <div className="w-32">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Health Score</span>
                      <span className={`font-mono ${
                        account.health >= 80 ? "text-[var(--color-positive)]" :
                        account.health >= 50 ? "text-[var(--color-warning)]" :
                        "text-[var(--color-negative)]"
                      }`}>{account.health}</span>
                    </div>
                    <Progress 
                      value={account.health} 
                      className={`h-1.5 ${
                        account.health >= 80 ? "[&>div]:bg-[var(--color-positive)]" :
                        account.health >= 50 ? "[&>div]:bg-[var(--color-warning)]" :
                        "[&>div]:bg-[var(--color-negative)]"
                      }`} 
                    />
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`text-[10px] ${
                      account.risk === "low" ? "bg-[var(--color-positive)]/20 text-[var(--color-positive)] border-[var(--color-positive)]/30" :
                      account.risk === "medium" ? "bg-[var(--color-warning)]/20 text-[var(--color-warning)] border-[var(--color-warning)]/30" :
                      account.risk === "high" ? "bg-[var(--color-negative)]/20 text-[var(--color-negative)] border-[var(--color-negative)]/30" :
                      "bg-red-500/30 text-red-400 border-red-500/30"
                    }`}
                  >
                    {account.risk === "critical" && <AlertTriangle className="w-3 h-3 mr-1" />}
                    {account.risk.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Accounts Table */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">All Accounts</CardTitle>
              <Badge variant="outline" className="text-xs">
                {accounts.length} accounts
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <DataTable
              columns={columns}
              data={accounts}
              rowHref={(item) => `/revenue/b2b/accounts/${item.id}`}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
