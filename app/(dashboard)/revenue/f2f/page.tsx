"use client"

import { useState } from "react"
import { PortalHeader } from "@/components/portal/header"
import { KPIStrip, type KPISection } from "@/components/portal/kpi-strip"
import { TrendChart } from "@/components/portal/trend-chart"
import { DataTable, StatusBadge, ChangeIndicator } from "@/components/portal/data-table"
import { KoreaMap } from "@/components/portal/korea-map"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Store, TrendingUp, Users } from "lucide-react"

const kpiSections: KPISection[] = [
  {
    title: "Revenue",
    titleKo: "매출",
    icon: <DollarSign className="w-4 h-4 text-cyan-400" />,
    color: "border-cyan-500/30",
    items: [
      { label: "Total Revenue", value: "₩7.9B", change: 3.2, status: "positive" as const },
      { label: "Gross Margin", value: "44.2%", change: 0.8, status: "positive" as const },
      { label: "Avg Ticket", value: "₩18,500", change: 2.1, status: "positive" as const },
    ],
  },
  {
    title: "Operations",
    titleKo: "운영",
    icon: <Store className="w-4 h-4 text-green-400" />,
    color: "border-green-500/30",
    items: [
      { label: "Active Stores", value: "1,203", change: 1.8, status: "positive" as const },
      { label: "Orders/Day", value: "42.3K", change: 4.2, status: "positive" as const },
      { label: "Capacity Util.", value: "81.2%", change: 2.1, status: "warning" as const },
    ],
  },
  {
    title: "Growth",
    titleKo: "성장",
    icon: <TrendingUp className="w-4 h-4 text-amber-400" />,
    color: "border-amber-500/30",
    items: [
      { label: "SSSG", value: "+3.8%", change: 0.5, status: "positive" as const },
      { label: "New Stores", value: "15", change: 25.0, status: "positive" as const },
      { label: "Closed Stores", value: "3", change: -40.0, status: "positive" as const },
    ],
  },
  {
    title: "Customers",
    titleKo: "고객",
    icon: <Users className="w-4 h-4 text-purple-400" />,
    color: "border-purple-500/30",
    items: [
      { label: "Active Customers", value: "298K", change: 2.1, status: "positive" as const },
      { label: "Retention", value: "76.3%", change: 1.4, status: "positive" as const },
      { label: "Avg Visits/Mo", value: "2.8", change: 3.2, status: "positive" as const },
    ],
  },
]

const stores = [
  { id: "1", name: "Seoul Gangnam Hub", region: "Seoul", status: "active", revenue: "₩285M", change: 5.2, orders: 3420, capacity: 92 },
  { id: "2", name: "Seoul Mapo Center", region: "Seoul", status: "active", revenue: "₩198M", change: 2.8, orders: 2890, capacity: 78 },
  { id: "3", name: "Busan Haeundae", region: "Busan", status: "warning", revenue: "₩156M", change: -1.2, orders: 2150, capacity: 65 },
  { id: "4", name: "Incheon Central", region: "Incheon", status: "active", revenue: "₩142M", change: 4.1, orders: 1980, capacity: 85 },
  { id: "5", name: "Daegu Downtown", region: "Daegu", status: "active", revenue: "₩128M", change: 3.5, orders: 1720, capacity: 72 },
  { id: "6", name: "Gwangju Main", region: "Gwangju", status: "active", revenue: "₩98M", change: 6.2, orders: 1340, capacity: 68 },
  { id: "7", name: "Daejeon Station", region: "Daejeon", status: "warning", revenue: "₩87M", change: -0.8, orders: 1180, capacity: 58 },
  { id: "8", name: "Ulsan Industrial", region: "Ulsan", status: "active", revenue: "₩76M", change: 2.4, orders: 1050, capacity: 74 },
]

const columns = [
  { key: "name", header: "Store Name" },
  { key: "region", header: "Region" },
  {
    key: "status",
    header: "Status",
    render: (item: typeof stores[0]) => <StatusBadge status={item.status} />,
  },
  { key: "revenue", header: "Revenue", align: "right" as const },
  {
    key: "change",
    header: "MoM",
    align: "right" as const,
    render: (item: typeof stores[0]) => <ChangeIndicator value={item.change} />,
  },
  {
    key: "orders",
    header: "Orders",
    align: "right" as const,
    render: (item: typeof stores[0]) => item.orders.toLocaleString(),
  },
  {
    key: "capacity",
    header: "Capacity",
    align: "right" as const,
    render: (item: typeof stores[0]) => (
      <Badge
        variant="outline"
        className={
          item.capacity > 85
            ? "bg-[var(--color-warning)]/10 text-[var(--color-warning)]"
            : "bg-secondary text-muted-foreground"
        }
      >
        {item.capacity}%
      </Badge>
    ),
  },
]

const revenueData = Array.from({ length: 30 }, (_, i) => ({
  date: `${i + 1}`,
  value: 240 + Math.random() * 40 + i * 1.2,
  previous: 220 + Math.random() * 30 + i * 0.8,
}))

const ordersData = Array.from({ length: 30 }, (_, i) => ({
  date: `${i + 1}`,
  value: 38 + Math.random() * 8 + i * 0.15,
}))

const kpiData = [
  { label: "Total Revenue", value: "₩7.9B", change: 3.2, status: "positive" },
  { label: "Gross Margin", value: "44.2%", change: 0.8, status: "positive" },
  { label: "Avg Ticket", value: "₩18,500", change: 2.1, status: "positive" },
]

export default function F2FRevenuePage() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)

  return (
    <div className="min-h-screen">
      <PortalHeader
        title="F2F Franchise Laundry"
        subtitle="대면 가맹 - Store performance and regional analytics"
      />

      <div className="p-6 space-y-6">
        {/* KPI Sections */}
        <KPIStrip sections={kpiSections} />

        {/* Map and Charts Row */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Interactive Korea Map */}
          <div className="min-h-0">
            <KoreaMap 
              onRegionSelect={setSelectedRegion}
              onStoreSelect={(storeId, regionId) => {
                console.log("[v0] Store selected:", storeId, "in region:", regionId)
              }}
            />
          </div>
          
          {/* Revenue Charts */}
          <div className="flex flex-col gap-4">
            <TrendChart
              title="Revenue Trend (Daily, ₩M)"
              data={revenueData}
              formatType="currency"
              showComparison
            />
            <TrendChart
              title="Orders/Day (K)"
              data={ordersData}
              formatType="customers"
            />
          </div>
        </div>

        {/* Stores Table */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">Store Performance</CardTitle>
              <Tabs defaultValue="all" className="w-auto">
                <TabsList className="h-8">
                  <TabsTrigger value="all" className="text-xs h-7">All</TabsTrigger>
                  <TabsTrigger value="seoul" className="text-xs h-7">Seoul</TabsTrigger>
                  <TabsTrigger value="busan" className="text-xs h-7">Busan</TabsTrigger>
                  <TabsTrigger value="other" className="text-xs h-7">Other</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <DataTable
              columns={columns}
              data={stores}
              rowHref={(item) => `/revenue/f2f/stores/${item.id}`}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
