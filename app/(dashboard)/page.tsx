"use client"

import { useState } from "react"
import { PortalHeader } from "@/components/portal/header"
import { KPIStrip, type KPISection } from "@/components/portal/kpi-strip"
import { AlertsSummary } from "@/components/portal/alerts-summary"
import { TopDrivers } from "@/components/portal/top-drivers"
import { TrendChart } from "@/components/portal/trend-chart"
import { Store, Smartphone, Building2, BarChart3, TrendingUp, TrendingDown, Users, MapPin, ShoppingCart, RefreshCw, X } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  ComposedChart,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const kpiSections: KPISection[] = [
  {
    title: "Overall",
    titleKo: "전체 현황",
    icon: <BarChart3 className="w-4 h-4 text-accent" />,
    color: "border-accent/30",
    items: [
      { label: "Total Revenue", value: "₩12.8B", change: 5.2, status: "positive" as const },
      { label: "Gross Margin", value: "42.3%", change: 1.8, status: "positive" as const },
      { label: "Contribution Margin", value: "28.5%", change: -0.4, status: "negative" as const },
      { label: "Total Orders", value: "2.1M", change: 6.7, status: "positive" as const },
    ],
  },
  {
    title: "F2F Franchise",
    titleKo: "대면 가맹",
    icon: <Store className="w-4 h-4 text-cyan-400" />,
    color: "border-cyan-500/30",
    items: [
      { label: "F2F Revenue", value: "₩7.9B", change: 3.2, status: "positive" as const },
      { label: "Active Stores", value: "1,203", change: 1.8, status: "positive" as const },
      { label: "SSSG", value: "+3.2%", change: 0.8, status: "positive" as const },
      { label: "Capacity Util.", value: "84.2%", change: 3.5, status: "warning" as const },
    ],
  },
  {
    title: "O2O App-based",
    titleKo: "비대면 O2O",
    icon: <Smartphone className="w-4 h-4 text-green-400" />,
    color: "border-green-500/30",
    items: [
      { label: "O2O Revenue", value: "₩3.2B", change: 12.5, status: "positive" as const },
      { label: "Active Users", value: "312K", change: 15.2, status: "positive" as const },
      { label: "Order Frequency", value: "2.4/mo", change: 5.8, status: "positive" as const },
      { label: "O2O Retention", value: "71.2%", change: 2.8, status: "positive" as const },
    ],
  },
  {
    title: "B2B Corporate",
    titleKo: "B2B 기업",
    icon: <Building2 className="w-4 h-4 text-amber-400" />,
    color: "border-amber-500/30",
    items: [
      { label: "B2B Revenue", value: "₩1.7B", change: -1.2, status: "negative" as const },
      { label: "B2B Accounts", value: "284", change: 4.5, status: "positive" as const },
      { label: "B2B Retention", value: "92%", change: -0.8, status: "warning" as const },
      { label: "Avg Contract", value: "₩6.2M", change: 2.1, status: "positive" as const },
    ],
  },
]

const alerts = [
  {
    id: "1",
    title: "Capacity Utilization Above Threshold",
    description: "Seoul Metro region at 94% capacity - expansion recommended",
    severity: "warning" as const,
    timestamp: "2 hours ago",
    metric: "Capacity",
    value: "94%",
  },
  {
    id: "2",
    title: "SSSG Decline in Busan Region",
    description: "Same-store sales growth dropped below target (-1.2%)",
    severity: "critical" as const,
    timestamp: "4 hours ago",
    metric: "SSSG",
    value: "-1.2%",
  },
  {
    id: "3",
    title: "O2O Order Volume Surge",
    description: "App orders increased 23% - review staffing levels",
    severity: "info" as const,
    timestamp: "6 hours ago",
    metric: "Orders",
    value: "+23%",
  },
]

const drivers = [
  {
    description: "O2O channel growth accelerating with new app features",
    impact: "+₩280M",
    direction: "positive" as const,
    metric: "O2O Revenue",
  },
  {
    description: "Rising energy costs impacting margin performance",
    impact: "-0.8%",
    direction: "negative" as const,
    metric: "Gross Margin",
  },
  {
    description: "B2B hotel partnership expansion in Seoul",
    impact: "+₩150M",
    direction: "positive" as const,
    metric: "B2B Revenue",
  },
]

const revenueData = Array.from({ length: 30 }, (_, i) => ({
  date: `${i + 1}`,
  value: 380 + Math.random() * 80 + i * 2,
  previous: 350 + Math.random() * 60 + i * 1.5,
}))

// F2F Chart Data
const f2fMonthlyRevenue = [
  { month: "Sep", revenue: 720, prevYear: 680, target: 700 },
  { month: "Oct", revenue: 750, prevYear: 710, target: 720 },
  { month: "Nov", revenue: 780, prevYear: 740, target: 750 },
  { month: "Dec", revenue: 820, prevYear: 790, target: 780 },
  { month: "Jan", revenue: 790, prevYear: 760, target: 800 },
  { month: "Feb", revenue: 850, prevYear: 800, target: 820 },
]

const f2fRegionData: Record<string, { name: string; value: number; color: string }[]> = {
  all: [
    { name: "Seoul", value: 42, color: "#06b6d4" },
    { name: "Gyeonggi", value: 28, color: "#22d3d1" },
    { name: "Busan", value: 12, color: "#14b8a6" },
    { name: "Daegu", value: 8, color: "#0d9488" },
    { name: "Others", value: 10, color: "#0f766e" },
  ],
  Sep: [
    { name: "Seoul", value: 38, color: "#06b6d4" },
    { name: "Gyeonggi", value: 30, color: "#22d3d1" },
    { name: "Busan", value: 14, color: "#14b8a6" },
    { name: "Daegu", value: 9, color: "#0d9488" },
    { name: "Others", value: 9, color: "#0f766e" },
  ],
  Oct: [
    { name: "Seoul", value: 40, color: "#06b6d4" },
    { name: "Gyeonggi", value: 29, color: "#22d3d1" },
    { name: "Busan", value: 13, color: "#14b8a6" },
    { name: "Daegu", value: 8, color: "#0d9488" },
    { name: "Others", value: 10, color: "#0f766e" },
  ],
  Nov: [
    { name: "Seoul", value: 41, color: "#06b6d4" },
    { name: "Gyeonggi", value: 28, color: "#22d3d1" },
    { name: "Busan", value: 13, color: "#14b8a6" },
    { name: "Daegu", value: 8, color: "#0d9488" },
    { name: "Others", value: 10, color: "#0f766e" },
  ],
  Dec: [
    { name: "Seoul", value: 44, color: "#06b6d4" },
    { name: "Gyeonggi", value: 27, color: "#22d3d1" },
    { name: "Busan", value: 11, color: "#14b8a6" },
    { name: "Daegu", value: 8, color: "#0d9488" },
    { name: "Others", value: 10, color: "#0f766e" },
  ],
  Jan: [
    { name: "Seoul", value: 43, color: "#06b6d4" },
    { name: "Gyeonggi", value: 28, color: "#22d3d1" },
    { name: "Busan", value: 11, color: "#14b8a6" },
    { name: "Daegu", value: 8, color: "#0d9488" },
    { name: "Others", value: 10, color: "#0f766e" },
  ],
  Feb: [
    { name: "Seoul", value: 45, color: "#06b6d4" },
    { name: "Gyeonggi", value: 26, color: "#22d3d1" },
    { name: "Busan", value: 12, color: "#14b8a6" },
    { name: "Daegu", value: 7, color: "#0d9488" },
    { name: "Others", value: 10, color: "#0f766e" },
  ],
}

const f2fStorePerformance = [
  { category: "Premium", stores: 180, revenue: 2.8 },
  { category: "Standard", stores: 620, revenue: 3.9 },
  { category: "Express", stores: 403, revenue: 1.2 },
]

// O2O Chart Data
const o2oUserGrowth = [
  { month: "Sep", mau: 245, newUsers: 32 },
  { month: "Oct", mau: 262, newUsers: 28 },
  { month: "Nov", mau: 278, newUsers: 35 },
  { month: "Dec", mau: 295, newUsers: 42 },
  { month: "Jan", mau: 305, newUsers: 38 },
  { month: "Feb", mau: 312, newUsers: 45 },
]

const o2oFunnelData = [
  { stage: "App Open", value: 100, users: "312K" },
  { stage: "Browse", value: 72, users: "225K" },
  { stage: "Add to Cart", value: 45, users: "140K" },
  { stage: "Checkout", value: 28, users: "87K" },
  { stage: "Complete", value: 22, users: "69K" },
]

const o2oOrderTypes = [
  { name: "Pickup", value: 45, color: "#22c55e" },
  { name: "Delivery", value: 38, color: "#16a34a" },
  { name: "Subscription", value: 17, color: "#15803d" },
]

// B2B Chart Data
const b2bSegmentRevenue = [
  { segment: "Hotel", current: 680, previous: 720 },
  { segment: "Medical", current: 520, previous: 480 },
  { segment: "Corporate", current: 380, previous: 350 },
  { segment: "Education", current: 120, previous: 100 },
]

const b2bPipelineData = [
  { stage: "Lead", value: 45, amount: "₩450M" },
  { stage: "Qualified", value: 28, amount: "₩320M" },
  { stage: "Proposal", value: 18, amount: "₩180M" },
  { stage: "Negotiation", value: 12, amount: "₩95M" },
  { stage: "Won", value: 5, amount: "₩42M" },
]

const b2bRetention = [
  { month: "Sep", rate: 94.2 },
  { month: "Oct", rate: 93.8 },
  { month: "Nov", rate: 93.5 },
  { month: "Dec", rate: 92.8 },
  { month: "Jan", rate: 92.2 },
  { month: "Feb", rate: 92.0 },
]

export default function DashboardPage() {
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null)
  
  const currentRegionData = selectedMonth ? f2fRegionData[selectedMonth] : f2fRegionData.all
  const selectedMonthData = selectedMonth ? f2fMonthlyRevenue.find(d => d.month === selectedMonth) : null

  const handleBarClick = (data: { month: string }) => {
    if (selectedMonth === data.month) {
      setSelectedMonth(null)
    } else {
      setSelectedMonth(data.month)
    }
  }

  return (
    <div className="min-h-screen">
      <PortalHeader title="Executive Overview" subtitle="Real-time business intelligence dashboard" />

      <div className="p-6 space-y-6">
        {/* KPI Scorecards by Revenue Stream */}
        <section>
          <h2 className="text-xs uppercase tracking-wider text-muted-foreground mb-3">
            Key Performance Indicators by Revenue Stream
          </h2>
          <KPIStrip sections={kpiSections} />
        </section>

        {/* Business Stream Analytics Tabs */}
        <section className="relative">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold tracking-wide text-foreground flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-cyan-400 via-green-400 to-amber-400 rounded-full" />
              Business Stream Analytics
            </h2>
            <div className="text-xs text-muted-foreground">Last updated: 5 min ago</div>
          </div>
          <Tabs defaultValue="f2f" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-secondary/80 via-secondary/60 to-secondary/80 p-1.5 h-14 rounded-xl border border-border/50 backdrop-blur-sm">
              <TabsTrigger value="f2f" className="relative data-[state=active]:bg-gradient-to-br data-[state=active]:from-cyan-500/30 data-[state=active]:to-cyan-600/10 data-[state=active]:text-cyan-400 data-[state=active]:shadow-lg data-[state=active]:shadow-cyan-500/20 data-[state=active]:border data-[state=active]:border-cyan-500/30 gap-2 rounded-lg transition-all duration-300 h-full">
                <div className="p-1.5 rounded-md bg-cyan-500/20 data-[state=active]:bg-cyan-500/30">
                  <Store className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xs font-semibold">F2F Franchise</span>
                  <span className="text-[10px] text-muted-foreground hidden sm:block">₩7.9B Revenue</span>
                </div>
              </TabsTrigger>
              <TabsTrigger value="o2o" className="relative data-[state=active]:bg-gradient-to-br data-[state=active]:from-green-500/30 data-[state=active]:to-green-600/10 data-[state=active]:text-green-400 data-[state=active]:shadow-lg data-[state=active]:shadow-green-500/20 data-[state=active]:border data-[state=active]:border-green-500/30 gap-2 rounded-lg transition-all duration-300 h-full">
                <div className="p-1.5 rounded-md bg-green-500/20 data-[state=active]:bg-green-500/30">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xs font-semibold">O2O App-based</span>
                  <span className="text-[10px] text-muted-foreground hidden sm:block">312K Users</span>
                </div>
              </TabsTrigger>
              <TabsTrigger value="b2b" className="relative data-[state=active]:bg-gradient-to-br data-[state=active]:from-amber-500/30 data-[state=active]:to-amber-600/10 data-[state=active]:text-amber-400 data-[state=active]:shadow-lg data-[state=active]:shadow-amber-500/20 data-[state=active]:border data-[state=active]:border-amber-500/30 gap-2 rounded-lg transition-all duration-300 h-full">
                <div className="p-1.5 rounded-md bg-amber-500/20 data-[state=active]:bg-amber-500/30">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xs font-semibold">B2B Corporate</span>
                  <span className="text-[10px] text-muted-foreground hidden sm:block">284 Accounts</span>
                </div>
              </TabsTrigger>
            </TabsList>

            {/* F2F Tab Content */}
            <TabsContent value="f2f" className="mt-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Monthly Revenue vs Target - Enhanced */}
                <Card className="lg:col-span-8 bg-gradient-to-br from-card via-card to-cyan-950/20 border-cyan-500/30 shadow-lg shadow-cyan-500/5">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-cyan-500/20">
                          <TrendingUp className="w-5 h-5 text-cyan-400" />
                        </div>
                        Monthly Revenue vs Target
                        {selectedMonth && (
                          <Badge variant="secondary" className="ml-2 bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                            {selectedMonth} Selected
                            <button onClick={() => setSelectedMonth(null)} className="ml-1 hover:text-white">
                              <X className="w-3 h-3" />
                            </button>
                          </Badge>
                        )}
                      </CardTitle>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-neutral-600" />
                          <span className="text-muted-foreground">Previous Year</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-cyan-400" />
                          <span className="text-muted-foreground">Current Year</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-0.5 bg-amber-400" />
                          <span className="text-muted-foreground">Target</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-baseline gap-3 mt-2">
                      <span className="text-3xl font-bold text-cyan-400">
                        {selectedMonthData ? `₩${selectedMonthData.revenue}M` : "₩7.9B"}
                      </span>
                      <span className="text-sm text-cyan-400 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        {selectedMonthData 
                          ? `${((selectedMonthData.revenue - selectedMonthData.target) / selectedMonthData.target * 100).toFixed(1)}% vs Target`
                          : "+3.2% vs Target"
                        }
                      </span>
                      <span className="text-xs text-muted-foreground ml-2">Click bar to filter region</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="w-full h-[280px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart 
                          data={f2fMonthlyRevenue} 
                          barCategoryGap="20%"
                          margin={{ top: 20, right: 20, left: 0, bottom: 5 }}
                          onClick={(data) => {
                            if (data && data.activePayload && data.activePayload[0]) {
                              handleBarClick(data.activePayload[0].payload)
                            }
                          }}
                          style={{ cursor: "pointer" }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                          <XAxis dataKey="month" stroke="#888" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#888" fontSize={12} tickLine={false} axisLine={false} domain={[600, 900]} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#0a0a0a", border: "1px solid #06b6d430", borderRadius: "12px", boxShadow: "0 8px 32px rgba(6, 182, 212, 0.2)" }}
                            labelStyle={{ color: "#fff", fontWeight: "bold" }}
                            itemStyle={{ color: "#fff" }}
                            cursor={{ fill: "rgba(6, 182, 212, 0.1)" }}
                          />
                          <Bar 
                            dataKey="prevYear" 
                            fill="#525252"
                            radius={[4, 4, 0, 0]} 
                            name="Previous Year"
                            barSize={28}
                          />
                          <Bar 
                            dataKey="revenue" 
                            radius={[4, 4, 0, 0]} 
                            name="Current Year"
                            barSize={28}
                          >
                            {f2fMonthlyRevenue.map((entry, index) => (
                              <Cell 
                                key={`cell-${index}`} 
                                fill={selectedMonth === entry.month ? "#22d3ee" : "#06b6d4"}
                                stroke={selectedMonth === entry.month ? "#22d3ee" : "transparent"}
                                strokeWidth={selectedMonth === entry.month ? 2 : 0}
                              />
                            ))}
                          </Bar>
                          <Line 
                            type="monotone" 
                            dataKey="target" 
                            stroke="#f59e0b" 
                            strokeWidth={2.5}
                            strokeDasharray="5 5"
                            dot={{ fill: "#f59e0b", strokeWidth: 0, r: 4 }}
                            activeDot={{ r: 6, stroke: "#f59e0b", strokeWidth: 2, fill: "#0a0a0a" }}
                            name="Target"
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Region Distribution - Enhanced Donut */}
                <Card className="lg:col-span-4 bg-gradient-to-br from-card via-card to-cyan-950/20 border-cyan-500/30 shadow-lg shadow-cyan-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-cyan-500/20">
                        <MapPin className="w-5 h-5 text-cyan-400" />
                      </div>
                      Revenue by Region
                      {selectedMonth && (
                        <Badge variant="secondary" className="ml-2 bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs">
                          {selectedMonth}
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative w-full" style={{ height: 200 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <defs>
                            <filter id="glowCyan">
                              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                              <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                              </feMerge>
                            </filter>
                          </defs>
                          <Pie
                            data={currentRegionData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={85}
                            paddingAngle={3}
                            dataKey="value"
                            strokeWidth={0}
                            animationDuration={300}
                          >
                            {currentRegionData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} filter="url(#glowCyan)" />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#0a0a0a", border: "1px solid #06b6d430", borderRadius: "12px" }}
                            formatter={(value: number) => [`${value}%`, "Share"]}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-white">1,203</div>
                          <div className="text-xs text-muted-foreground">Total Stores</div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 mt-4">
                      {currentRegionData.slice(0, 4).map((item) => (
                        <div key={item.name} className="flex items-center justify-between p-2 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }} />
                            <span className="text-sm">{item.name}</span>
                          </div>
                          <span className="text-sm font-semibold text-cyan-400">{item.value}%</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Store Performance by Type - Enhanced Cards */}
                <Card className="lg:col-span-12 bg-gradient-to-br from-card via-card to-cyan-950/20 border-cyan-500/30 shadow-lg shadow-cyan-500/5">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-cyan-500/20">
                          <Store className="w-5 h-5 text-cyan-400" />
                        </div>
                        Store Performance by Category
                      </CardTitle>
                      <div className="text-sm text-muted-foreground">
                        Active Stores: <span className="text-cyan-400 font-semibold">1,203</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      {f2fStorePerformance.map((item, idx) => (
                        <div key={item.category} className="relative overflow-hidden bg-gradient-to-br from-secondary/50 to-secondary/20 rounded-xl p-5 border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 group">
                          <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
                          <div className="relative">
                            <div className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">{item.category}</div>
                            <div className="text-4xl font-bold text-cyan-400 mb-1">{item.stores}</div>
                            <div className="text-sm text-muted-foreground mb-4">active stores</div>
                            <div className="pt-4 border-t border-cyan-500/20">
                              <div className="flex items-baseline gap-2">
                                <span className="text-2xl font-bold text-white">₩{item.revenue}B</span>
                                <span className="text-xs text-green-400 flex items-center gap-0.5">
                                  <TrendingUp className="w-3 h-3" />
                                  +{(Math.random() * 5 + 1).toFixed(1)}%
                                </span>
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">monthly revenue</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* O2O Tab Content */}
            <TabsContent value="o2o" className="mt-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* User Growth - Larger Chart */}
                <Card className="lg:col-span-8 bg-gradient-to-br from-card via-card to-green-950/20 border-green-500/30 shadow-lg shadow-green-500/5">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-green-500/20">
                          <Users className="w-5 h-5 text-green-400" />
                        </div>
                        MAU & New User Growth
                      </CardTitle>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-green-400" />
                          <span className="text-muted-foreground">MAU (K)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-emerald-600" />
                          <span className="text-muted-foreground">New Users (K)</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-baseline gap-3 mt-2">
                      <span className="text-3xl font-bold text-green-400">312K</span>
                      <span className="text-sm text-green-400 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        +27.3% YoY
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="w-full" style={{ height: 280 }}>
                      <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={o2oUserGrowth} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="mauGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#22c55e" stopOpacity={0.4}/>
                              <stop offset="100%" stopColor="#22c55e" stopOpacity={0.05}/>
                            </linearGradient>
                            <linearGradient id="newUserGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#059669" stopOpacity={0.3}/>
                              <stop offset="100%" stopColor="#059669" stopOpacity={0.05}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                          <XAxis dataKey="month" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#0a0a0a", border: "1px solid #22c55e30", borderRadius: "12px", boxShadow: "0 8px 32px rgba(34, 197, 94, 0.2)" }}
                            labelStyle={{ color: "#fff", fontWeight: "bold", marginBottom: "8px" }}
                            itemStyle={{ color: "#22c55e" }}
                          />
                          <Area type="monotone" dataKey="mau" stroke="#22c55e" strokeWidth={3} fill="url(#mauGradient)" name="MAU" dot={{ fill: "#22c55e", strokeWidth: 2, r: 4 }} activeDot={{ r: 6, stroke: "#22c55e", strokeWidth: 2, fill: "#0a0a0a" }} />
                          <Area type="monotone" dataKey="newUsers" stroke="#059669" strokeWidth={2} fill="url(#newUserGradient)" name="New Users" dot={{ fill: "#059669", strokeWidth: 2, r: 3 }} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Order Type Distribution - Enhanced Donut */}
                <Card className="lg:col-span-4 bg-gradient-to-br from-card via-card to-green-950/20 border-green-500/30 shadow-lg shadow-green-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-green-500/20">
                        <ShoppingCart className="w-5 h-5 text-green-400" />
                      </div>
                      Order Type Mix
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative w-full" style={{ height: 200 }}>
                      <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                          <defs>
                            <filter id="glow">
                              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                              <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                              </feMerge>
                            </filter>
                          </defs>
                          <Pie
                            data={o2oOrderTypes}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={85}
                            paddingAngle={3}
                            dataKey="value"
                            strokeWidth={0}
                          >
                            {o2oOrderTypes.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} filter="url(#glow)" />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#0a0a0a", border: "1px solid #22c55e30", borderRadius: "12px" }}
                            formatter={(value: number) => [`${value}%`, "Share"]}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      {/* Center Stats */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-white">2.1M</div>
                          <div className="text-xs text-muted-foreground">Total Orders</div>
                        </div>
                      </div>
                    </div>
                    {/* Legend with values */}
                    <div className="space-y-2 mt-4">
                      {o2oOrderTypes.map((item) => (
                        <div key={item.name} className="flex items-center justify-between p-2 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }} />
                            <span className="text-sm">{item.name}</span>
                          </div>
                          <span className="text-sm font-semibold text-green-400">{item.value}%</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Conversion Funnel - Full Width, Enhanced */}
                <Card className="lg:col-span-12 bg-gradient-to-br from-card via-card to-green-950/20 border-green-500/30 shadow-lg shadow-green-500/5">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-green-500/20">
                          <RefreshCw className="w-5 h-5 text-green-400" />
                        </div>
                        Conversion Funnel
                      </CardTitle>
                      <div className="text-sm text-muted-foreground">
                        Overall Conversion: <span className="text-green-400 font-semibold">22%</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      {/* Funnel Visualization */}
                      <div className="flex items-stretch gap-1 h-[180px]">
                        {o2oFunnelData.map((item, idx) => {
                          const widthPercent = 100 - (idx * 15)
                          const nextWidthPercent = idx < o2oFunnelData.length - 1 ? 100 - ((idx + 1) * 15) : widthPercent
                          return (
                            <div key={item.stage} className="flex-1 flex flex-col">
                              {/* Top Stats */}
                              <div className="text-center mb-2">
                                <div className="text-xl font-bold text-white">{item.users}</div>
                                <div className="text-xs text-muted-foreground">{item.stage}</div>
                              </div>
                              {/* Funnel Bar */}
                              <div className="flex-1 flex items-center justify-center">
                                <div 
                                  className="h-full rounded-lg relative overflow-hidden transition-all duration-300 hover:scale-105"
                                  style={{ 
                                    width: `${widthPercent}%`,
                                    background: `linear-gradient(180deg, ${idx === 0 ? '#22c55e' : idx === 1 ? '#16a34a' : idx === 2 ? '#15803d' : idx === 3 ? '#166534' : '#14532d'} 0%, ${idx === 0 ? '#16a34a' : idx === 1 ? '#15803d' : idx === 2 ? '#166534' : idx === 3 ? '#14532d' : '#052e16'} 100%)`,
                                    boxShadow: `0 0 20px ${idx === 0 ? '#22c55e40' : '#16a34a30'}`
                                  }}
                                >
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-lg font-bold text-white drop-shadow-lg">{item.value}%</span>
                                  </div>
                                </div>
                              </div>
                              {/* Drop-off indicator */}
                              {idx < o2oFunnelData.length - 1 && (
                                <div className="text-center mt-2">
                                  <div className="text-xs text-red-400">
                                    -{o2oFunnelData[idx].value - o2oFunnelData[idx + 1].value}%
                                  </div>
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* B2B Tab Content */}
            <TabsContent value="b2b" className="mt-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                {/* Segment Revenue Comparison - Enhanced */}
                <Card className="lg:col-span-8 bg-gradient-to-br from-card via-card to-amber-950/20 border-amber-500/30 shadow-lg shadow-amber-500/5">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-amber-500/20">
                          <Building2 className="w-5 h-5 text-amber-400" />
                        </div>
                        Revenue by Segment - YoY Comparison
                      </CardTitle>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-stone-500" />
                          <span className="text-muted-foreground">Previous</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-amber-400" />
                          <span className="text-muted-foreground">Current</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-baseline gap-3 mt-2">
                      <span className="text-3xl font-bold text-amber-400">₩1.7B</span>
                      <span className="text-sm text-red-400 flex items-center gap-1">
                        <TrendingDown className="w-4 h-4" />
                        -1.2% YoY
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="w-full" style={{ height: 280 }}>
                      <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={b2bSegmentRevenue} layout="vertical" barGap={8} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="prevGradient" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#78716c" stopOpacity={0.4}/>
                              <stop offset="100%" stopColor="#78716c" stopOpacity={0.8}/>
                            </linearGradient>
                            <linearGradient id="currGradient" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#d97706" stopOpacity={0.8}/>
                              <stop offset="100%" stopColor="#f59e0b" stopOpacity={1}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                          <XAxis type="number" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis type="category" dataKey="segment" stroke="#666" fontSize={12} width={80} tickLine={false} axisLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#0a0a0a", border: "1px solid #f59e0b30", borderRadius: "12px", boxShadow: "0 8px 32px rgba(245, 158, 11, 0.2)" }}
                            labelStyle={{ color: "#fff", fontWeight: "bold" }}
                          />
                          <Bar dataKey="previous" fill="url(#prevGradient)" radius={[0, 6, 6, 0]} name="Previous Year" />
                          <Bar dataKey="current" fill="url(#currGradient)" radius={[0, 6, 6, 0]} name="Current Year" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Retention Rate Trend - Enhanced */}
                <Card className="lg:col-span-4 bg-gradient-to-br from-card via-card to-amber-950/20 border-amber-500/30 shadow-lg shadow-amber-500/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-semibold flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-amber-500/20">
                        <TrendingDown className="w-5 h-5 text-amber-400" />
                      </div>
                      Retention Trend
                    </CardTitle>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-2xl font-bold text-amber-400">92.0%</span>
                      <span className="text-xs text-red-400">-2.2% from Sep</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="w-full" style={{ height: 260 }}>
                      <ResponsiveContainer width="100%" height={260}>
                        <AreaChart data={b2bRetention} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="retentionGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4}/>
                              <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.05}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                          <XAxis dataKey="month" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="#666" fontSize={12} domain={[90, 95]} tickLine={false} axisLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#0a0a0a", border: "1px solid #f59e0b30", borderRadius: "12px" }}
                            formatter={(value: number) => [`${value}%`, "Retention"]}
                          />
                          <Area type="monotone" dataKey="rate" stroke="#f59e0b" strokeWidth={3} fill="url(#retentionGradient)" dot={{ fill: "#f59e0b", strokeWidth: 2, r: 4 }} activeDot={{ r: 6, stroke: "#f59e0b", strokeWidth: 2, fill: "#0a0a0a" }} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Sales Pipeline - Enhanced */}
                <Card className="lg:col-span-12 bg-gradient-to-br from-card via-card to-amber-950/20 border-amber-500/30 shadow-lg shadow-amber-500/5">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-amber-500/20">
                          <BarChart3 className="w-5 h-5 text-amber-400" />
                        </div>
                        Sales Pipeline
                      </CardTitle>
                      <div className="text-sm text-muted-foreground">
                        Total Pipeline Value: <span className="text-amber-400 font-semibold">₩1.09B</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="relative">
                      <div className="flex items-stretch gap-2 h-[180px]">
                        {b2bPipelineData.map((item, idx) => {
                          return (
                            <div key={item.stage} className="flex-1 flex flex-col group">
                              <div className="text-center mb-2">
                                <div className="text-xl font-bold text-white">{item.amount}</div>
                                <div className="text-xs text-muted-foreground">{item.stage}</div>
                              </div>
                              <div className="flex-1 flex items-center justify-center">
                                <div 
                                  className="h-full rounded-lg relative overflow-hidden transition-all duration-300 hover:scale-105 cursor-pointer"
                                  style={{ 
                                    width: `${100 - idx * 15}%`,
                                    background: `linear-gradient(180deg, ${idx === 0 ? '#f59e0b' : idx === 1 ? '#d97706' : idx === 2 ? '#b45309' : idx === 3 ? '#92400e' : '#78350f'} 0%, ${idx === 0 ? '#d97706' : idx === 1 ? '#b45309' : idx === 2 ? '#92400e' : idx === 3 ? '#78350f' : '#451a03'} 100%)`,
                                    boxShadow: `0 0 20px ${idx === 0 ? '#f59e0b40' : '#d9770630'}`
                                  }}
                                >
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="text-lg font-bold text-white drop-shadow-lg">{item.value}</span>
                                  </div>
                                </div>
                              </div>
                              {idx < b2bPipelineData.length - 1 && (
                                <div className="text-center mt-2">
                                  <div className="text-xs text-amber-400/70">
                                    {Math.round((b2bPipelineData[idx + 1].value / item.value) * 100)}% conv.
                                  </div>
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Charts and Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrendChart
              title="Revenue Trend (Daily, ₩M)"
              data={revenueData}
              formatType="currency"
              showComparison
            />
          </div>
          <div>
            <AlertsSummary alerts={alerts} />
          </div>
        </div>

        {/* Top Drivers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TopDrivers drivers={drivers} />
          <TrendChart
            title="Customer Growth (Daily, K)"
            data={Array.from({ length: 30 }, (_, i) => ({
              date: `${i + 1}`,
              value: 450 + Math.random() * 30 + i * 1.2,
            }))}
            formatType="customers"
          />
        </div>
      </div>
    </div>
  )
}
