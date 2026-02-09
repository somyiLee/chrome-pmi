"use client"

import { useState, useEffect } from "react"
import { PortalHeader } from "@/components/portal/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  AlertTriangle,
  AlertCircle,
  Info,
  Search,
  Clock,
  MapPin,
  TrendingDown,
  TrendingUp,
  CheckCircle,
  XCircle,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Filter,
  ArrowRight,
  Eye,
  MessageSquare,
  Zap,
  Target,
  Users,
  DollarSign,
  Activity,
  BarChart3,
  RefreshCcw,
  Bell,
  BellOff,
  ExternalLink,
  PlayCircle,
  PauseCircle,
  Lightbulb,
  ArrowUpRight,
  ArrowDownRight,
  Store,
  Building2,
  Smartphone,
} from "lucide-react"
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts"

interface Alert {
  id: string
  title: string
  titleKo: string
  description: string
  descriptionKo: string
  severity: "critical" | "warning" | "info"
  status: "active" | "investigating" | "resolved" | "dismissed"
  timestamp: string
  timestampKo: string
  metric: string
  metricKo: string
  value: string
  threshold: string
  location?: string
  locationKo?: string
  assignee?: string
  relatedEntities: string[]
  stream?: "f2f" | "o2o" | "b2b"
  impact?: string
  impactKo?: string
  trendData?: { time: string; value: number; threshold?: number }[]
  rootCauses?: { cause: string; probability: number }[]
  recommendations?: { action: string; priority: "high" | "medium" | "low" }[]
}

const alerts: Alert[] = [
  {
    id: "ALT-001",
    title: "Capacity Utilization Critical - Seoul Metro",
    titleKo: "설비 가동률 위험 - 서울 수도권",
    description: "Seoul Gangnam Hub operating at 94% capacity for 3 consecutive days. Risk of service delays and quality issues.",
    descriptionKo: "서울 강남 허브가 3일 연속 94% 가동률로 운영 중. 서비스 지연 및 품질 이슈 발생 위험.",
    severity: "critical",
    status: "investigating",
    timestamp: "2 hours ago",
    timestampKo: "2시간 전",
    metric: "Capacity Utilization",
    metricKo: "설비 가동률",
    value: "94%",
    threshold: ">90%",
    location: "Seoul Gangnam Hub",
    locationKo: "서울 강남 허브",
    assignee: "김민준",
    relatedEntities: ["서울 강남 허브", "설비 용량", "주문량"],
    stream: "f2f",
    impact: "₩45M potential revenue at risk",
    impactKo: "약 4,500만원 매출 리스크",
    trendData: Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      value: 75 + Math.random() * 15 + (i > 8 && i < 20 ? 10 : 0),
      threshold: 90,
    })),
    rootCauses: [
      { cause: "성수기 주문량 급증", probability: 85 },
      { cause: "장비 2대 정기점검 중", probability: 72 },
      { cause: "인력 부족 (2명 휴가)", probability: 45 },
    ],
    recommendations: [
      { action: "인근 물류센터로 주문 분산 처리", priority: "high" },
      { action: "임시 인력 배치 (최소 3명)", priority: "high" },
      { action: "장비 점검 일정 조정", priority: "medium" },
    ],
  },
  {
    id: "ALT-002",
    title: "SSSG Below Target - Busan Region",
    titleKo: "동일점포 성장률 목표 미달 - 부산권",
    description: "Same-store sales growth in Busan region dropped to -1.2%, significantly below the 3% target.",
    descriptionKo: "부산권 동일점포 매출성장률이 -1.2%로 하락, 목표 3% 대비 크게 미달.",
    severity: "critical",
    status: "active",
    timestamp: "4 hours ago",
    timestampKo: "4시간 전",
    metric: "SSSG",
    metricKo: "동일점포 성장률",
    value: "-1.2%",
    threshold: "<0%",
    location: "Busan Region",
    locationKo: "부산권역",
    relatedEntities: ["부산 해운대", "매출", "시장점유율"],
    stream: "f2f",
    impact: "₩120M monthly revenue impact",
    impactKo: "월 1억 2천만원 매출 영향",
    trendData: Array.from({ length: 12 }, (_, i) => ({
      time: `${i + 1}월`,
      value: 3.2 - i * 0.35 + Math.random() * 0.5,
      threshold: 0,
    })),
    rootCauses: [
      { cause: "경쟁사 공격적 할인 프로모션", probability: 78 },
      { cause: "지역 경기 침체", probability: 65 },
      { cause: "신규 경쟁점 2개소 오픈", probability: 58 },
    ],
    recommendations: [
      { action: "지역 타겟 프로모션 진행", priority: "high" },
      { action: "경쟁사 가격 대응 전략 수립", priority: "high" },
      { action: "VIP 고객 리텐션 프로그램 강화", priority: "medium" },
    ],
  },
  {
    id: "ALT-003",
    title: "O2O Order Volume Surge",
    titleKo: "O2O 주문량 급증 감지",
    description: "App orders increased 23% above forecast. Review staffing and processing capacity.",
    descriptionKo: "앱 주문량이 예측 대비 23% 초과. 인력 및 처리 용량 점검 필요.",
    severity: "warning",
    status: "active",
    timestamp: "6 hours ago",
    timestampKo: "6시간 전",
    metric: "Order Volume",
    metricKo: "주문량",
    value: "+23%",
    threshold: ">15%",
    location: "Nationwide",
    locationKo: "전국",
    relatedEntities: ["O2O 채널", "주문", "처리용량"],
    stream: "o2o",
    impact: "Service quality may be affected",
    impactKo: "서비스 품질 영향 가능성",
    trendData: Array.from({ length: 24 }, (_, i) => ({
      time: `${i}:00`,
      value: 100 + Math.random() * 20 + (i > 10 && i < 16 ? 25 : 0),
      threshold: 115,
    })),
    rootCauses: [
      { cause: "앱 푸시 마케팅 캠페인 효과", probability: 92 },
      { cause: "날씨 영향 (우천)", probability: 68 },
      { cause: "경쟁사 서비스 중단", probability: 25 },
    ],
    recommendations: [
      { action: "처리 인력 증원 요청", priority: "high" },
      { action: "배송 파트너 추가 배치", priority: "medium" },
      { action: "예상 처리 시간 안내 발송", priority: "low" },
    ],
  },
  {
    id: "ALT-004",
    title: "B2B Contract Renewal Risk - Lotte Hotel",
    titleKo: "B2B 계약 갱신 위험 - 롯데호텔",
    description: "Lotte Hotel World contract expires in 2 months with declining satisfaction scores.",
    descriptionKo: "롯데호텔 월드 계약이 2개월 후 만료 예정이며 만족도 점수 하락 중.",
    severity: "warning",
    status: "investigating",
    timestamp: "1 day ago",
    timestampKo: "1일 전",
    metric: "Contract Status",
    metricKo: "계약 상태",
    value: "60일",
    threshold: "<90일",
    location: "Seoul",
    locationKo: "서울",
    assignee: "박지은",
    relatedEntities: ["롯데호텔 월드", "B2B", "NPS"],
    stream: "b2b",
    impact: "₩280M annual contract at risk",
    impactKo: "연 2.8억원 계약 위험",
    trendData: Array.from({ length: 6 }, (_, i) => ({
      time: `${i + 1}월`,
      value: 82 - i * 4 + Math.random() * 3,
      threshold: 70,
    })),
    rootCauses: [
      { cause: "서비스 불만 (배송 지연)", probability: 75 },
      { cause: "담당자 변경에 따른 소통 부재", probability: 62 },
      { cause: "경쟁사 제안 검토 중", probability: 48 },
    ],
    recommendations: [
      { action: "긴급 미팅 요청 및 불만사항 청취", priority: "high" },
      { action: "특별 할인 및 서비스 업그레이드 제안", priority: "high" },
      { action: "전담 계정 매니저 배정", priority: "medium" },
    ],
  },
  {
    id: "ALT-005",
    title: "Customer Acquisition Cost Spike",
    titleKo: "고객 획득 비용 급등",
    description: "CAC increased 18% this month due to competitive marketing environment.",
    descriptionKo: "경쟁적 마케팅 환경으로 이번 달 CAC가 18% 상승.",
    severity: "warning",
    status: "active",
    timestamp: "1 day ago",
    timestampKo: "1일 전",
    metric: "CAC",
    metricKo: "고객획득비용",
    value: "₩10,100",
    threshold: ">₩9,000",
    relatedEntities: ["마케팅", "O2O", "CAC"],
    stream: "o2o",
    impact: "Marketing ROI declining",
    impactKo: "마케팅 ROI 하락 중",
    trendData: Array.from({ length: 12 }, (_, i) => ({
      time: `${i + 1}월`,
      value: 7500 + i * 200 + Math.random() * 500,
      threshold: 9000,
    })),
    rootCauses: [
      { cause: "경쟁사 마케팅 비용 증가", probability: 82 },
      { cause: "디지털 광고 단가 상승", probability: 75 },
      { cause: "전환율 하락", probability: 45 },
    ],
    recommendations: [
      { action: "레퍼럴 프로그램 강화", priority: "high" },
      { action: "오가닉 채널 투자 확대", priority: "medium" },
      { action: "마케팅 채널 믹스 재검토", priority: "medium" },
    ],
  },
  {
    id: "ALT-006",
    title: "New Store Performance - Daejeon Station",
    titleKo: "신규점 실적 부진 - 대전역점",
    description: "Daejeon Station store performing 15% below projections in first 3 months.",
    descriptionKo: "대전역점이 개점 3개월 차 기준 목표 대비 15% 하회 실적.",
    severity: "info",
    status: "active",
    timestamp: "2 days ago",
    timestampKo: "2일 전",
    metric: "Revenue vs Target",
    metricKo: "목표 대비 매출",
    value: "-15%",
    threshold: "<-10%",
    location: "Daejeon Station",
    locationKo: "대전역",
    relatedEntities: ["대전역점", "신규점", "매출"],
    stream: "f2f",
    impact: "ROI timeline extended",
    impactKo: "투자 회수 기간 연장",
    trendData: Array.from({ length: 3 }, (_, i) => ({
      time: `${i + 1}개월차`,
      value: 85 - i * 3 + Math.random() * 5,
      threshold: 100,
    })),
    rootCauses: [
      { cause: "상권 분석 오류", probability: 55 },
      { cause: "인지도 부족", probability: 72 },
      { cause: "운영 미숙", probability: 38 },
    ],
    recommendations: [
      { action: "지역 마케팅 집중 투자", priority: "high" },
      { action: "오픈 프로모션 연장", priority: "medium" },
      { action: "운영 교육 강화", priority: "low" },
    ],
  },
  {
    id: "ALT-007",
    title: "Equipment Maintenance Due - Multiple Locations",
    titleKo: "장비 정기점검 지연 - 복수 지점",
    description: "12 locations have equipment maintenance overdue by more than 7 days.",
    descriptionKo: "12개 지점에서 장비 정기점검이 7일 이상 지연 중.",
    severity: "info",
    status: "active",
    timestamp: "3 days ago",
    timestampKo: "3일 전",
    metric: "Maintenance Status",
    metricKo: "점검 상태",
    value: "12개 지점",
    threshold: ">5개 지점",
    relatedEntities: ["장비", "유지보수", "운영"],
    stream: "f2f",
    impact: "Equipment failure risk increasing",
    impactKo: "장비 고장 리스크 증가",
    rootCauses: [
      { cause: "점검 인력 부족", probability: 80 },
      { cause: "부품 조달 지연", probability: 55 },
      { cause: "일정 관리 미흡", probability: 42 },
    ],
    recommendations: [
      { action: "외부 정비 업체 긴급 투입", priority: "high" },
      { action: "점검 일정 재조정", priority: "medium" },
      { action: "예비 부품 확보", priority: "low" },
    ],
  },
  {
    id: "ALT-008",
    title: "High Customer Satisfaction - Incheon Central",
    titleKo: "고객 만족도 우수 - 인천 중앙점",
    description: "Incheon Central store achieved 4.9/5.0 rating with 500+ reviews this month.",
    descriptionKo: "인천 중앙점이 이번 달 500건 이상 리뷰에서 4.9/5.0 평점 달성.",
    severity: "info",
    status: "resolved",
    timestamp: "3 days ago",
    timestampKo: "3일 전",
    metric: "Customer Rating",
    metricKo: "고객 평점",
    value: "4.9/5.0",
    threshold: ">4.5",
    location: "Incheon Central",
    locationKo: "인천 중앙",
    relatedEntities: ["인천 중앙점", "NPS", "리뷰"],
    stream: "f2f",
    impact: "Best practice case study",
    impactKo: "베스트 프랙티스 사례",
    rootCauses: [
      { cause: "우수 점장 리더십", probability: 88 },
      { cause: "직원 교육 프로그램 성과", probability: 75 },
      { cause: "시설 투자 효과", probability: 62 },
    ],
    recommendations: [
      { action: "성공 사례 전파 및 교육", priority: "high" },
      { action: "점장 인센티브 지급", priority: "medium" },
      { action: "타 지점 벤치마킹 프로그램", priority: "medium" },
    ],
  },
]

// Realtime simulation for live feel
const useRealtimeValue = (baseValue: number, variance: number = 2) => {
  const [value, setValue] = useState(baseValue)
  useEffect(() => {
    const interval = setInterval(() => {
      setValue(prev => {
        const change = (Math.random() - 0.5) * variance
        return Math.max(0, prev + change)
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [variance])
  return value
}

export default function AlertsPage() {
  const [search, setSearch] = useState("")
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(alerts[0])
  const [activeTab, setActiveTab] = useState("all")
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    trend: true,
    rootCause: true,
    recommendations: true,
    timeline: false,
  })
  const [isLive, setIsLive] = useState(true)
  const [streamFilter, setStreamFilter] = useState<"all" | "f2f" | "o2o" | "b2b">("all")
  const [summaryFilter, setSummaryFilter] = useState<string | null>(null)

  // Simulated realtime values
  const liveCapacity = useRealtimeValue(94, 1.5)
  const liveOrders = useRealtimeValue(123, 5)

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case "critical":
        return {
          icon: AlertCircle,
          color: "text-[var(--color-negative)]",
          bg: "bg-[var(--color-negative)]/10",
          border: "border-[var(--color-negative)]/30",
          labelKo: "긴급",
        }
      case "warning":
        return {
          icon: AlertTriangle,
          color: "text-[var(--color-warning)]",
          bg: "bg-[var(--color-warning)]/10",
          border: "border-[var(--color-warning)]/30",
          labelKo: "경고",
        }
      default:
        return {
          icon: Info,
          color: "text-[var(--color-info)]",
          bg: "bg-[var(--color-info)]/10",
          border: "border-[var(--color-info)]/30",
          labelKo: "정보",
        }
    }
  }

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "active":
        return { label: "Active", labelKo: "활성", color: "bg-[var(--color-negative)]/10 text-[var(--color-negative)]" }
      case "investigating":
        return { label: "Investigating", labelKo: "조사중", color: "bg-[var(--color-warning)]/10 text-[var(--color-warning)]" }
      case "resolved":
        return { label: "Resolved", labelKo: "해결됨", color: "bg-[var(--color-positive)]/10 text-[var(--color-positive)]" }
      case "dismissed":
        return { label: "Dismissed", labelKo: "무시됨", color: "bg-secondary text-muted-foreground" }
      default:
        return { label: status, labelKo: status, color: "bg-secondary text-muted-foreground" }
    }
  }

  const getStreamConfig = (stream?: string) => {
    switch (stream) {
      case "f2f":
        return { icon: Store, label: "F2F", color: "text-cyan-400", bg: "bg-cyan-500/10" }
      case "o2o":
        return { icon: Smartphone, label: "O2O", color: "text-green-400", bg: "bg-green-500/10" }
      case "b2b":
        return { icon: Building2, label: "B2B", color: "text-amber-400", bg: "bg-amber-500/10" }
      default:
        return { icon: Activity, label: "All", color: "text-muted-foreground", bg: "bg-secondary" }
    }
  }

  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case "high":
        return { color: "text-[var(--color-negative)]", bg: "bg-[var(--color-negative)]/10", labelKo: "높음" }
      case "medium":
        return { color: "text-[var(--color-warning)]", bg: "bg-[var(--color-warning)]/10", labelKo: "중간" }
      default:
        return { color: "text-[var(--color-info)]", bg: "bg-[var(--color-info)]/10", labelKo: "낮음" }
    }
  }

  const filteredAlerts = alerts.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.titleKo.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase()) ||
      a.descriptionKo.toLowerCase().includes(search.toLowerCase())
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "critical" && a.severity === "critical") ||
      (activeTab === "warning" && a.severity === "warning") ||
      (activeTab === "active" && (a.status === "active" || a.status === "investigating"))
    const matchesStream = streamFilter === "all" || a.stream === streamFilter
    const matchesSummary = (() => {
      if (!summaryFilter) return true
      switch (summaryFilter) {
        case "긴급 알림": return a.severity === "critical" && a.status !== "resolved"
        case "경고": return a.severity === "warning" && a.status !== "resolved"
        case "정보": return a.severity === "info" && a.status !== "resolved"
        case "조사중": return a.status === "investigating"
        case "금일 발생": return true // all alerts shown for "today"
        case "해결 대기": return a.status === "active"
        default: return true
      }
    })()
    return matchesSearch && matchesTab && matchesStream && matchesSummary
  })

  const alertCounts = {
    critical: alerts.filter((a) => a.severity === "critical" && a.status !== "resolved").length,
    warning: alerts.filter((a) => a.severity === "warning" && a.status !== "resolved").length,
    info: alerts.filter((a) => a.severity === "info" && a.status !== "resolved").length,
    f2f: alerts.filter((a) => a.stream === "f2f" && a.status !== "resolved").length,
    o2o: alerts.filter((a) => a.stream === "o2o" && a.status !== "resolved").length,
    b2b: alerts.filter((a) => a.stream === "b2b" && a.status !== "resolved").length,
  }

  return (
    <div className="min-h-screen">
      <PortalHeader title="알림 및 조사" subtitle="이상 징후 모니터링, 문제 조사, 해결 추적" />

      <div className="p-6 space-y-6">
        {/* Live Status Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className={cn("w-2 h-2 rounded-full", isLive ? "bg-green-500 animate-pulse" : "bg-muted-foreground")} />
              <span className="text-xs text-muted-foreground">{isLive ? "실시간 모니터링 중" : "일시정지됨"}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsLive(!isLive)}
              className="text-xs"
            >
              {isLive ? <PauseCircle className="w-3 h-3 mr-1" /> : <PlayCircle className="w-3 h-3 mr-1" />}
              {isLive ? "일시정지" : "재개"}
            </Button>
          </div>
          <div className="flex items-center gap-2">
            {/* Stream Filter */}
            <div className="flex items-center gap-1 bg-secondary/50 rounded-md p-1">
              {(["all", "f2f", "o2o", "b2b"] as const).map((stream) => {
                const config = getStreamConfig(stream === "all" ? undefined : stream)
                return (
                  <Button
                    key={stream}
                    variant={streamFilter === stream ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setStreamFilter(stream)}
                    className={cn("text-xs h-7 px-2", streamFilter === stream && config.color)}
                  >
                    <config.icon className="w-3 h-3 mr-1" />
                    {stream.toUpperCase()}
                    {stream !== "all" && (
                      <Badge variant="outline" className="ml-1 text-[8px] px-1 py-0 h-4">
                        {alertCounts[stream]}
                      </Badge>
                    )}
                  </Button>
                )
              })}
            </div>
            <Button variant="outline" size="sm" className="text-xs bg-transparent">
              <RefreshCcw className="w-3 h-3 mr-1" />
              새로고침
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            { label: "긴급 알림", labelEn: "Critical", count: alertCounts.critical, color: "text-[var(--color-negative)]", bg: "bg-[var(--color-negative)]/10", icon: AlertCircle },
            { label: "경고", labelEn: "Warning", count: alertCounts.warning, color: "text-[var(--color-warning)]", bg: "bg-[var(--color-warning)]/10", icon: AlertTriangle },
            { label: "정보", labelEn: "Info", count: alertCounts.info, color: "text-[var(--color-info)]", bg: "bg-[var(--color-info)]/10", icon: Info },
            { label: "조사중", labelEn: "Investigating", count: alerts.filter((a) => a.status === "investigating").length, color: "text-accent", bg: "bg-accent/10", icon: Eye },
            { label: "금일 발생", labelEn: "Today", count: 5, color: "text-foreground", bg: "bg-secondary", icon: Clock },
            { label: "해결 대기", labelEn: "Pending", count: alerts.filter((a) => a.status === "active").length, color: "text-purple-400", bg: "bg-purple-500/10", icon: Target },
          ].map((item) => (
            <Card
              key={item.label}
              onClick={() => setSummaryFilter(summaryFilter === item.label ? null : item.label)}
              className={cn(
                "bg-card border-border hover:border-accent/50 transition-all cursor-pointer",
                item.bg,
                summaryFilter === item.label && "ring-2 ring-accent border-accent/60 scale-[1.02]",
                summaryFilter && summaryFilter !== item.label && "opacity-50"
              )}
            >
              <CardContent className="p-3">
                <div className="flex items-center justify-between mb-1">
                  <item.icon className={cn("w-4 h-4", item.color)} />
                  <p className={cn("text-xl font-semibold font-mono", item.color)}>{item.count}</p>
                </div>
                <p className="text-xs text-muted-foreground">{item.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-340px)]">
          {/* Alert List */}
          <Card className="bg-card border-border overflow-hidden flex flex-col">
            <CardHeader className="pb-3 shrink-0">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[var(--color-warning)]" />
                  알림 목록
                </CardTitle>
                <Badge variant="outline" className="text-xs">{filteredAlerts.length}건</Badge>
              </div>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="알림 검색..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 bg-secondary border-border"
                />
              </div>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-3">
                <TabsList className="w-full h-8">
                  <TabsTrigger value="all" className="text-xs flex-1 h-7">전체</TabsTrigger>
                  <TabsTrigger value="critical" className="text-xs flex-1 h-7">긴급</TabsTrigger>
                  <TabsTrigger value="warning" className="text-xs flex-1 h-7">경고</TabsTrigger>
                  <TabsTrigger value="active" className="text-xs flex-1 h-7">활성</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent className="pt-0 flex-1 overflow-y-auto">
              <div className="space-y-2">
                {filteredAlerts.map((alert) => {
                  const config = getSeverityConfig(alert.severity)
                  const statusConfig = getStatusConfig(alert.status)
                  const streamConfig = getStreamConfig(alert.stream)
                  const Icon = config.icon

                  return (
                    <button
                      key={alert.id}
                      onClick={() => setSelectedAlert(alert)}
                      className={cn(
                        "w-full p-3 rounded-md border transition-all text-left group",
                        selectedAlert?.id === alert.id
                          ? cn(config.bg, config.border, "ring-1 ring-accent/50")
                          : "bg-secondary/20 border-border hover:bg-secondary/40 hover:border-accent/30"
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn("p-1.5 rounded-md", config.bg)}>
                          <Icon className={cn("w-3.5 h-3.5", config.color)} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                            <span className="text-[10px] text-muted-foreground font-mono">{alert.id}</span>
                            <Badge variant="outline" className={cn("text-[8px] px-1 py-0 h-4", statusConfig.color)}>
                              {statusConfig.labelKo}
                            </Badge>
                            {alert.stream && (
                              <Badge variant="outline" className={cn("text-[8px] px-1 py-0 h-4", streamConfig.bg, streamConfig.color)}>
                                <streamConfig.icon className="w-2 h-2 mr-0.5" />
                                {streamConfig.label}
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm font-medium text-foreground line-clamp-1">{alert.titleKo}</p>
                          <div className="flex items-center gap-2 mt-1.5 text-[10px] text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {alert.timestampKo}
                            {alert.locationKo && (
                              <>
                                <span>·</span>
                                <MapPin className="w-3 h-3" />
                                {alert.locationKo}
                              </>
                            )}
                          </div>
                          {alert.impactKo && (
                            <div className="mt-1.5 text-[10px] text-[var(--color-negative)]">
                              <DollarSign className="w-3 h-3 inline mr-0.5" />
                              {alert.impactKo}
                            </div>
                          )}
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Alert Details */}
          <Card className="bg-card border-border lg:col-span-2 overflow-hidden flex flex-col">
            {selectedAlert ? (
              <>
                <CardHeader className="pb-3 shrink-0 border-b border-border">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <Badge variant="outline" className="text-[10px] font-mono">{selectedAlert.id}</Badge>
                        <Badge variant="outline" className={cn("text-[10px]", getSeverityConfig(selectedAlert.severity).bg, getSeverityConfig(selectedAlert.severity).color)}>
                          {getSeverityConfig(selectedAlert.severity).labelKo}
                        </Badge>
                        <Badge variant="outline" className={cn("text-[10px]", getStatusConfig(selectedAlert.status).color)}>
                          {getStatusConfig(selectedAlert.status).labelKo}
                        </Badge>
                        {selectedAlert.stream && (
                          <Badge variant="outline" className={cn("text-[10px]", getStreamConfig(selectedAlert.stream).bg, getStreamConfig(selectedAlert.stream).color)}>
                            {getStreamConfig(selectedAlert.stream).label}
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-base">{selectedAlert.titleKo}</CardTitle>
                      {selectedAlert.impactKo && (
                        <p className="text-sm text-[var(--color-negative)] mt-1 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          {selectedAlert.impactKo}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-3 h-3 mr-2" />
                        조사 시작
                      </Button>
                      <Button size="sm">
                        <CheckCircle className="w-3 h-3 mr-2" />
                        해결 완료
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-4 flex-1 overflow-y-auto space-y-4">
                  {/* Description */}
                  <div className="p-3 rounded-md bg-secondary/30 border border-border">
                    <p className="text-sm text-foreground">{selectedAlert.descriptionKo}</p>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-4 gap-3">
                    <div className="p-3 rounded-md bg-secondary/30 border border-border">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">측정 지표</p>
                      <p className="text-sm font-medium">{selectedAlert.metricKo}</p>
                    </div>
                    <div className="p-3 rounded-md bg-secondary/30 border border-border">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">현재 값</p>
                      <p className="text-sm font-mono font-medium text-[var(--color-negative)]">{selectedAlert.value}</p>
                    </div>
                    <div className="p-3 rounded-md bg-secondary/30 border border-border">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">임계값</p>
                      <p className="text-sm font-mono font-medium">{selectedAlert.threshold}</p>
                    </div>
                    <div className="p-3 rounded-md bg-secondary/30 border border-border">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">위치</p>
                      <p className="text-sm font-medium">{selectedAlert.locationKo || "전국"}</p>
                    </div>
                  </div>

                  {/* Trend Chart - Collapsible */}
                  {selectedAlert.trendData && (
                    <div className="border border-border rounded-md overflow-hidden">
                      <button
                        onClick={() => toggleSection("trend")}
                        className="w-full flex items-center justify-between p-3 bg-secondary/20 hover:bg-secondary/30 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <BarChart3 className="w-4 h-4 text-accent" />
                          <span className="text-sm font-medium">추이 분석</span>
                        </div>
                        {expandedSections.trend ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      {expandedSections.trend && (
                        <div className="p-3">
                          <div className="h-[140px] w-full overflow-hidden">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={selectedAlert.trendData}>
                                <defs>
                                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                                  </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                <XAxis dataKey="time" tick={{ fill: "#737373", fontSize: 10 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: "#737373", fontSize: 10 }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px", color: "#e5e5e5" }} />
                                {selectedAlert.trendData[0].threshold && (
                                  <ReferenceLine y={selectedAlert.trendData[0].threshold} stroke="#f87171" strokeDasharray="3 3" label={{ value: "임계값", fill: "#f87171", fontSize: 10 }} />
                                )}
                                <Area type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={2} fill="url(#colorValue)" />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Root Cause Analysis - Collapsible */}
                  {selectedAlert.rootCauses && (
                    <div className="border border-border rounded-md overflow-hidden">
                      <button
                        onClick={() => toggleSection("rootCause")}
                        className="w-full flex items-center justify-between p-3 bg-secondary/20 hover:bg-secondary/30 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-amber-400" />
                          <span className="text-sm font-medium">원인 분석 (AI)</span>
                          <Badge variant="outline" className="text-[8px]">Beta</Badge>
                        </div>
                        {expandedSections.rootCause ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      {expandedSections.rootCause && (
                        <div className="p-3 space-y-2">
                          {selectedAlert.rootCauses.map((cause, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-2 rounded-md bg-secondary/30">
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-sm">{cause.cause}</span>
                                  <span className={cn(
                                    "text-xs font-mono",
                                    cause.probability >= 70 ? "text-[var(--color-negative)]" : 
                                    cause.probability >= 50 ? "text-[var(--color-warning)]" : "text-muted-foreground"
                                  )}>
                                    {cause.probability}%
                                  </span>
                                </div>
                                <Progress value={cause.probability} className={cn(
                                  "h-1.5",
                                  cause.probability >= 70 ? "[&>div]:bg-[var(--color-negative)]" : 
                                  cause.probability >= 50 ? "[&>div]:bg-[var(--color-warning)]" : ""
                                )} />
                              </div>
                              <Button variant="ghost" size="sm" className="h-7 px-2">
                                <ExternalLink className="w-3 h-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Recommendations - Collapsible */}
                  {selectedAlert.recommendations && (
                    <div className="border border-border rounded-md overflow-hidden">
                      <button
                        onClick={() => toggleSection("recommendations")}
                        className="w-full flex items-center justify-between p-3 bg-secondary/20 hover:bg-secondary/30 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Lightbulb className="w-4 h-4 text-green-400" />
                          <span className="text-sm font-medium">권장 조치</span>
                          <Badge variant="outline" className="text-[8px] text-green-400 border-green-400/30">{selectedAlert.recommendations.length}건</Badge>
                        </div>
                        {expandedSections.recommendations ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      {expandedSections.recommendations && (
                        <div className="p-3 space-y-2">
                          {selectedAlert.recommendations.map((rec, idx) => {
                            const priorityConfig = getPriorityConfig(rec.priority)
                            return (
                              <div key={idx} className="flex items-center gap-3 p-2 rounded-md bg-secondary/30 hover:bg-secondary/50 transition-colors">
                                <div className={cn("w-1.5 h-8 rounded-full", priorityConfig.bg)} />
                                <div className="flex-1">
                                  <span className="text-sm">{rec.action}</span>
                                </div>
                                <Badge variant="outline" className={cn("text-[8px]", priorityConfig.color, priorityConfig.bg)}>
                                  {priorityConfig.labelKo}
                                </Badge>
                                <Button variant="outline" size="sm" className="h-7 px-2 text-xs bg-transparent">
                                  실행
                                  <ArrowRight className="w-3 h-3 ml-1" />
                                </Button>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Related Entities */}
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">관련 엔티티</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedAlert.relatedEntities.map((entity) => (
                        <Badge key={entity} variant="outline" className="text-xs cursor-pointer hover:bg-accent/20">
                          {entity}
                          <ExternalLink className="w-2.5 h-2.5 ml-1" />
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">빠른 작업</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: "데이터 조회", icon: ArrowRight, href: "/revenue" },
                        { label: "시뮬레이션", icon: TrendingUp, href: "/simulation" },
                        { label: "코멘트 작성", icon: MessageSquare },
                        { label: "알림 해제", icon: BellOff },
                      ].map((action) => (
                        <Button
                          key={action.label}
                          variant="outline"
                          className="justify-start bg-transparent hover:bg-accent/10"
                          size="sm"
                        >
                          <action.icon className="w-3 h-3 mr-2" />
                          {action.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Timeline - Collapsible */}
                  <div className="border border-border rounded-md overflow-hidden">
                    <button
                      onClick={() => toggleSection("timeline")}
                      className="w-full flex items-center justify-between p-3 bg-secondary/20 hover:bg-secondary/30 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">활동 타임라인</span>
                      </div>
                      {expandedSections.timeline ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                    {expandedSections.timeline && (
                      <div className="p-3 space-y-3">
                        {[
                          { time: selectedAlert.timestampKo, action: "알림 발생", user: "시스템", type: "alert" },
                          ...(selectedAlert.status === "investigating"
                            ? [
                                { time: "1시간 전", action: "조사 시작", user: selectedAlert.assignee || "팀", type: "investigate" },
                                { time: "30분 전", action: "원인 분석 완료", user: "AI 시스템", type: "analysis" },
                              ]
                            : []),
                          ...(selectedAlert.status === "resolved"
                            ? [
                                { time: "1시간 전", action: "조치 완료", user: selectedAlert.assignee || "팀", type: "resolved" },
                              ]
                            : []),
                        ].map((event, i) => (
                          <div key={i} className="flex gap-3">
                            <div className={cn(
                              "w-2 h-2 rounded-full mt-1.5",
                              event.type === "alert" ? "bg-[var(--color-negative)]" :
                              event.type === "investigate" ? "bg-[var(--color-warning)]" :
                              event.type === "resolved" ? "bg-[var(--color-positive)]" : "bg-accent"
                            )} />
                            <div className="flex-1">
                              <p className="text-sm">{event.action}</p>
                              <p className="text-xs text-muted-foreground">{event.time} · {event.user}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Assignee */}
                  {selectedAlert.assignee && (
                    <div className="flex items-center justify-between p-3 rounded-md bg-secondary/30 border border-border">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                          <span className="text-sm font-medium text-accent">{selectedAlert.assignee.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{selectedAlert.assignee}</p>
                          <p className="text-xs text-muted-foreground">담당자</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <MessageSquare className="w-3 h-3 mr-1" />
                        메시지
                      </Button>
                    </div>
                  )}
                </CardContent>
              </>
            ) : (
              <CardContent className="flex-1 flex items-center justify-center flex-col gap-3">
                <AlertCircle className="w-12 h-12 text-muted-foreground/30" />
                <p className="text-muted-foreground text-sm">알림을 선택하여 상세 정보를 확인하세요</p>
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
