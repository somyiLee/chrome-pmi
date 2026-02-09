"use client"

import { useState } from "react"
import { PortalHeader } from "@/components/portal/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Target,
  Zap,
  Users,
  DollarSign,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  BarChart3,
  Building2,
  FileText,
  Shield,
  Handshake,
  UserPlus,
  RefreshCw,
  History,
  Calendar,
  ChevronLeft,
  Briefcase,
  Percent,
} from "lucide-react"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  ReferenceLine,
  BarChart,
  Bar,
  ComposedChart,
} from "recharts"

// Chart colors
const CHART_COLORS = {
  primary: "#22d3ee",
  secondary: "#a3a3a3",
  positive: "#4ade80",
  warning: "#facc15",
  negative: "#f87171",
  purple: "#a78bfa",
  amber: "#f59e0b",
  grid: "#333333",
  axis: "#737373",
}

// Weekly history data (mock) for B2B
const weeklyHistory = [
  {
    weekId: "2025-W06",
    weekLabel: "2025년 2월 1주차 (2/3 - 2/9)",
    createdAt: "2025-02-09",
    summary: {
      keyInsight: "Marriott 계정 이탈 위기, 긴급 대응 필요",
      completedActions: 2,
      newActions: 2,
      targetRevenue: "₩1.75B",
      actualRevenue: "₩1.70B",
      achievement: 97.1,
    },
    highlights: [
      { type: "warning", text: "Marriott Health Score 32로 급락" },
      { type: "action", text: "본사 GM 긴급 미팅 스케줄링 완료" },
      { type: "success", text: "Medical 세그먼트 신규 계약 2건" },
    ],
  },
  {
    weekId: "2025-W05",
    weekLabel: "2025년 1월 5주차 (1/27 - 2/2)",
    createdAt: "2025-02-02",
    summary: {
      keyInsight: "Q1 계약 갱신 파이프라인 확정, Win Rate 개선 필요",
      completedActions: 3,
      newActions: 1,
      targetRevenue: "₩1.72B",
      actualRevenue: "₩1.70B",
      achievement: 98.8,
    },
    highlights: [
      { type: "success", text: "Samsung 캠퍼스 계약 갱신 완료" },
      { type: "info", text: "Enterprise 타겟 리스트 100개 확정" },
      { type: "warning", text: "Hotel 세그먼트 YoY -3.2% 지속" },
    ],
  },
  {
    weekId: "2025-W04",
    weekLabel: "2025년 1월 4주차 (1/20 - 1/26)",
    createdAt: "2025-01-26",
    summary: {
      keyInsight: "Lost Deal 분석 완료, 가격 경쟁력 이슈 확인",
      completedActions: 2,
      newActions: 3,
      targetRevenue: "₩1.68B",
      actualRevenue: "₩165B",
      achievement: 98.2,
    },
    highlights: [
      { type: "success", text: "Proposal→Won 전환율 38% 달성" },
      { type: "info", text: "제안서 템플릿 개편 완료" },
      { type: "action", text: "경쟁사 가격 분석 진행 중" },
    ],
  },
  {
    weekId: "2025-W03",
    weekLabel: "2025년 1월 3주차 (1/13 - 1/19)",
    createdAt: "2025-01-19",
    summary: {
      keyInsight: "Medical 세그먼트 성장 가속화 확인",
      completedActions: 4,
      newActions: 2,
      targetRevenue: "₩1.65B",
      actualRevenue: "₩1.64B",
      achievement: 99.4,
    },
    highlights: [
      { type: "success", text: "Medical YoY +5.8%로 목표 초과" },
      { type: "success", text: "신규 병원 계약 3건 체결" },
      { type: "info", text: "레퍼런스 케이스 문서화 완료" },
    ],
  },
  {
    weekId: "2025-W02",
    weekLabel: "2025년 1월 2주차 (1/6 - 1/12)",
    createdAt: "2025-01-12",
    summary: {
      keyInsight: "신년 영업 킥오프, Q1 전략 확정",
      completedActions: 2,
      newActions: 4,
      targetRevenue: "₩1.62B",
      actualRevenue: "₩1.60B",
      achievement: 98.8,
    },
    highlights: [
      { type: "success", text: "Q1 영업 목표 확정 및 공유" },
      { type: "info", text: "At-risk 계정 모니터링 체계 구축" },
      { type: "action", text: "Enterprise 전담팀 구성 논의 시작" },
    ],
  },
]

// 3-month forecast data for B2B
const threeMonthForecast = {
  revenue: [
    { month: "1월", actual: 1.65, forecast: null, target: 1.82 },
    { month: "2월", actual: 1.70, forecast: null, target: 1.90 },
    { month: "3월", actual: null, forecast: 1.78, target: 2.05, low: 1.68, high: 1.88 },
    { month: "4월", actual: null, forecast: 1.85, target: 2.15, low: 1.72, high: 1.98 },
    { month: "5월", actual: null, forecast: 1.95, target: 2.30, low: 1.80, high: 2.10 },
  ],
  pipeline: [
    { month: "1월", value: 380, won: 125 },
    { month: "2월", value: 420, won: 145 },
    { month: "3월", value: 485, won: 168 },
    { month: "4월", value: 520, won: 182 },
    { month: "5월", value: 580, won: 205 },
  ],
}

// 6-month forecast data
const sixMonthForecast = {
  revenue: [
    { month: "1월", actual: 1.65, forecast: null, target: 1.82 },
    { month: "2월", actual: 1.70, forecast: null, target: 1.90 },
    { month: "3월", actual: null, forecast: 1.78, target: 2.05 },
    { month: "4월", actual: null, forecast: 1.85, target: 2.15 },
    { month: "5월", actual: null, forecast: 1.95, target: 2.30 },
    { month: "6월", actual: null, forecast: 2.05, target: 2.42 },
    { month: "7월", actual: null, forecast: 2.18, target: 2.58 },
    { month: "8월", actual: null, forecast: 2.32, target: 2.75 },
  ],
}

// Strategic actions for B2B
const strategicActions = {
  threeMonth: [
    {
      id: 1,
      priority: "critical",
      category: "계정 유지",
      title: "위험 계정 긴급 대응 - Marriott, Lotte Hotel",
      description: "Health Score 50 미만 계정 2건 이탈 방지. 계약 갱신 3개월 이내로 즉각 대응 필요",
      impact: "연간 계약 ₩560M 유지",
      deadline: "3월 중순",
      progress: 30,
      metrics: [
        { label: "위험 계정", value: "2건", status: "negative" },
        { label: "예상 이탈 손실", value: "₩560M", status: "negative" },
        { label: "갱신 기한", value: "2-3월", status: "warning" },
      ],
      nextSteps: [
        "Marriott: 본사 GM 미팅 즉시 스케줄링",
        "Lotte Hotel: 서비스 품질 이슈 현장 점검",
        "두 계정 맞춤형 개선안 및 가격 협상안 준비",
      ],
    },
    {
      id: 2,
      priority: "critical",
      category: "계약 갱신",
      title: "Q1 계약 갱신율 96% 달성",
      description: "현재 갱신율 92%에서 96%로 상향 필요. 3월 내 갱신 예정 계약 12건 중 11건 이상 성공 목표",
      impact: "분기 매출 안정화 +₩218M",
      deadline: "3월 말",
      progress: 45,
      metrics: [
        { label: "현재 갱신율", value: "92%", status: "warning" },
        { label: "목표 갱신율", value: "96%", status: "positive" },
        { label: "3월 갱신 건수", value: "12건", status: "neutral" },
      ],
      nextSteps: [
        "갱신 대상 고객별 만족도 서베이 실시",
        "장기 계약 (2년) 전환 시 10% 할인 제안",
        "부가 서비스 패키지 무상 제공 검토",
      ],
    },
    {
      id: 3,
      priority: "high",
      category: "신규 영업",
      title: "파이프라인 Win Rate 40% 달성",
      description: "현재 Win Rate 34%를 40%로 개선. 제안서 품질 향상 및 영업 프로세스 최적화 필요",
      impact: "신규 계약 +₩120M/분기",
      deadline: "5월 초",
      progress: 35,
      metrics: [
        { label: "현재 Win Rate", value: "34%", status: "warning" },
        { label: "목표 Win Rate", value: "40%", status: "positive" },
        { label: "파이프라인", value: "₩420M", status: "positive" },
      ],
      nextSteps: [
        "Lost Deal 분석 - 실패 원인 Top 3 도출",
        "제안서 템플릿 및 가격 체계 개편",
        "경쟁사 대비 차별점 강조 자료 제작",
      ],
    },
  ],
  sixMonth: [
    {
      id: 4,
      priority: "critical",
      category: "시장 확장",
      title: "Enterprise 세그먼트 본격 공략",
      description: "현재 Corporate 67개 계정에서 대기업 10개 신규 수주 목표. 연간 계약 ₩50M 이상 규모",
      impact: "연매출 +₩500M",
      deadline: "8월 말",
      progress: 20,
      metrics: [
        { label: "목표 대기업", value: "10개", status: "neutral" },
        { label: "평균 계약 규모", value: "₩50M+", status: "positive" },
        { label: "현재 파이프라인", value: "3개", status: "warning" },
      ],
      nextSteps: [
        "타겟 기업 100개 리스트 및 의사결정자 맵핑",
        "Enterprise 전담 영업팀 구성 (4월)",
        "대기업 레퍼런스 케이스 3건 확보 (5월)",
      ],
    },
    {
      id: 5,
      priority: "high",
      category: "세그먼트 회복",
      title: "Hotel 세그먼트 역성장 전환",
      description: "Hotel 세그먼트 YoY -3.2% 역성장을 +5%로 전환. 서비스 차별화 및 가격 경쟁력 확보",
      impact: "Hotel 매출 +₩65M/월",
      deadline: "7월 말",
      progress: 25,
      metrics: [
        { label: "현재 YoY", value: "-3.2%", status: "negative" },
        { label: "목표 YoY", value: "+5%", status: "positive" },
        { label: "Hotel 계정 수", value: "128개", status: "neutral" },
      ],
      nextSteps: [
        "호텔 전용 프리미엄 서비스 라인 출시 (4월)",
        "경쟁사 대비 가격 재조정 (5월)",
        "호텔 업계 주요 컨퍼런스 스폰서십 (6월)",
      ],
    },
    {
      id: 6,
      priority: "high",
      category: "신규 시장",
      title: "Education 시장 신규 진출",
      description: "대학교, 연구기관 등 Education 세그먼트 신규 개척. 계절성 있지만 안정적 반복 매출",
      impact: "신규 매출 채널 +₩180M/년",
      deadline: "8월 말",
      progress: 10,
      metrics: [
        { label: "타겟 기관", value: "50개", status: "neutral" },
        { label: "예상 계약 규모", value: "₩3.6M/기관", status: "positive" },
        { label: "진출 완료", value: "0개", status: "warning" },
      ],
      nextSteps: [
        "주요 대학 시설관리팀 컨택 (4-5월)",
        "Education 맞춤 가격 패키지 개발 (5월)",
        "2학기 시작 전 계약 체결 목표 (7-8월)",
      ],
    },
    {
      id: 7,
      priority: "medium",
      category: "조직 확장",
      title: "B2B 영업팀 50% 확대",
      description: "현재 영업팀 12명에서 18명으로 확대. 신규 세그먼트 및 Enterprise 공략 인력 확보",
      impact: "영업 커버리지 +50%",
      deadline: "6월 말",
      progress: 15,
      metrics: [
        { label: "현재 인원", value: "12명", status: "neutral" },
        { label: "목표 인원", value: "18명", status: "positive" },
        { label: "채용 진행", value: "2명", status: "warning" },
      ],
      nextSteps: [
        "Enterprise 영업 경력자 3명 채용 (3-4월)",
        "신규 세그먼트 담당자 3명 채용 (4-5월)",
        "온보딩 및 교육 프로그램 운영 (5-6월)",
      ],
    },
  ],
}

// Account health at-risk
const atRiskAccounts = [
  {
    name: "Marriott Dongdaemun",
    segment: "Hotel",
    health: 32,
    contractValue: "₩18M/월",
    renewalDate: "2025-02",
    issues: ["서비스 품질 불만", "가격 재협상 요구"],
    action: "본사 GM 긴급 미팅",
  },
  {
    name: "Lotte Hotel World",
    segment: "Hotel",
    health: 45,
    contractValue: "₩28M/월",
    renewalDate: "2025-03",
    issues: ["응답 시간 지연", "경쟁사 제안 검토 중"],
    action: "현장 품질 점검 및 개선안 제시",
  },
  {
    name: "SK Hynix Campus",
    segment: "Corporate",
    health: 58,
    contractValue: "₩32M/월",
    renewalDate: "2025-09",
    issues: ["비용 절감 압박", "서비스 범위 축소 검토"],
    action: "효율화 제안 및 장기 계약 혜택 안내",
  },
]

// Pipeline stages with opportunities
const pipelineOpportunities = [
  {
    stage: "Lead",
    count: 45,
    value: "₩680M",
    conversion: "100%",
    action: "리드 퀄리파이 가속화",
    priority: "medium",
  },
  {
    stage: "Qualified",
    count: 28,
    value: "₩520M",
    conversion: "62%",
    action: "니즈 분석 및 제안 준비",
    priority: "high",
  },
  {
    stage: "Proposal",
    count: 15,
    value: "₩380M",
    conversion: "33%",
    action: "제안서 품질 향상 필요",
    priority: "critical",
  },
  {
    stage: "Negotiation",
    count: 8,
    value: "₩210M",
    conversion: "18%",
    action: "가격/조건 협상 지원",
    priority: "critical",
  },
  {
    stage: "Closed Won",
    count: 5,
    value: "₩145M",
    conversion: "11%",
    action: "온보딩 및 성공 사례화",
    priority: "high",
  },
]

// Segment strategy
const segmentStrategy = [
  {
    segment: "Hotel",
    currentRevenue: "₩765M",
    yoy: -3.2,
    retention: 88.5,
    status: "warning",
    strategy: "프리미엄 서비스 차별화",
    targetGrowth: "+5%",
  },
  {
    segment: "Medical",
    currentRevenue: "₩544M",
    yoy: 5.8,
    retention: 95.2,
    status: "positive",
    strategy: "성장 가속화 및 레퍼런스 확대",
    targetGrowth: "+12%",
  },
  {
    segment: "Corporate",
    currentRevenue: "₩391M",
    yoy: 2.1,
    retention: 93.8,
    status: "neutral",
    strategy: "Enterprise 세그먼트 확장",
    targetGrowth: "+15%",
  },
]

// Risk factors for B2B
const riskFactors = [
  {
    risk: "핵심 고객 이탈",
    probability: "높음",
    impact: "매출 -15%",
    mitigation: "At-risk 계정 집중 관리 및 선제적 대응",
    timeline: "즉시",
  },
  {
    risk: "경쟁사 가격 공세",
    probability: "높음",
    impact: "마진 -5%p",
    mitigation: "서비스 품질 차별화 및 부가가치 제안",
    timeline: "3개월 내",
  },
  {
    risk: "영업 인력 이탈",
    probability: "중간",
    impact: "파이프라인 -20%",
    mitigation: "인센티브 강화 및 조직 문화 개선",
    timeline: "6개월 내",
  },
  {
    risk: "경기 침체로 인한 예산 삭감",
    probability: "중간",
    impact: "계약 규모 -10%",
    mitigation: "필수 서비스 포지셔닝 및 ROI 입증",
    timeline: "연간",
  },
]

// Scenario comparison for B2B
const scenarioData = [
  { month: "3월", base: 1.78, optimistic: 1.88, pessimistic: 1.68 },
  { month: "4월", base: 1.85, optimistic: 1.98, pessimistic: 1.72 },
  { month: "5월", base: 1.95, optimistic: 2.10, pessimistic: 1.80 },
  { month: "6월", base: 2.05, optimistic: 2.25, pessimistic: 1.88 },
  { month: "7월", base: 2.18, optimistic: 2.42, pessimistic: 1.95 },
  { month: "8월", base: 2.32, optimistic: 2.60, pessimistic: 2.05 },
]

function PriorityBadge({ priority }: { priority: string }) {
  const config = {
    critical: { label: "긴급", className: "bg-red-500/20 text-red-400 border-red-500/30" },
    high: { label: "높음", className: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
    medium: { label: "보통", className: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
    low: { label: "낮음", className: "bg-neutral-500/20 text-neutral-400 border-neutral-500/30" },
  }
  const { label, className } = config[priority as keyof typeof config] || config.medium
  return <Badge variant="outline" className={className}>{label}</Badge>
}

function StatusIndicator({ status }: { status: string }) {
  const config = {
    positive: "bg-green-500",
    warning: "bg-amber-500",
    negative: "bg-red-500",
    neutral: "bg-neutral-500",
  }
  return <span className={`inline-block w-2 h-2 rounded-full ${config[status as keyof typeof config] || config.neutral}`} />
}

function HighlightBadge({ type }: { type: string }) {
  const config = {
    success: { icon: CheckCircle2, className: "text-green-400" },
    warning: { icon: AlertTriangle, className: "text-amber-400" },
    action: { icon: Zap, className: "text-cyan-400" },
    info: { icon: FileText, className: "text-blue-400" },
  }
  const { icon: Icon, className } = config[type as keyof typeof config] || config.info
  return <Icon className={`w-3.5 h-3.5 ${className}`} />
}

function ActionCard({ action, expanded, onToggle }: { action: typeof strategicActions.threeMonth[0], expanded: boolean, onToggle: () => void }) {
  return (
    <Card className="bg-card border-border hover:border-amber-500/30 transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <PriorityBadge priority={action.priority} />
              <Badge variant="outline" className="bg-secondary/50 text-muted-foreground">
                {action.category}
              </Badge>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {action.deadline}
              </span>
            </div>
            <CardTitle className="text-base font-medium">{action.title}</CardTitle>
            <CardDescription className="text-sm">{action.description}</CardDescription>
          </div>
          <div className="text-right shrink-0">
            <div className="text-xs text-muted-foreground">예상 효과</div>
            <div className="text-sm font-semibold text-amber-400">{action.impact}</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-4">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">진행률</span>
            <span className="font-medium">{action.progress}%</span>
          </div>
          <Progress value={action.progress} className="h-1.5" />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3">
          {action.metrics.map((metric, idx) => (
            <div key={idx} className="bg-secondary/30 rounded-lg p-2.5 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <StatusIndicator status={metric.status} />
                <span className="text-xs text-muted-foreground">{metric.label}</span>
              </div>
              <div className="text-sm font-semibold">{metric.value}</div>
            </div>
          ))}
        </div>

        {/* Next Steps - Expandable */}
        <div>
          <button
            onClick={onToggle}
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors w-full"
          >
            <span className={`w-4 h-4 transition-transform ${expanded ? "rotate-90" : ""}`}>•</span>
            다음 단계 ({action.nextSteps.length})
          </button>
          {expanded && (
            <ul className="mt-2 space-y-1.5 ml-6">
              {action.nextSteps.map((step, idx) => (
                <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">•</span>
                  {step}
                </li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default function B2BInsightsPage() {
  const [timeframe, setTimeframe] = useState<"3month" | "6month">("3month")
  const [expandedActions, setExpandedActions] = useState<number[]>([1])
  const [selectedWeek, setSelectedWeek] = useState<string>("current")
  const [viewMode, setViewMode] = useState<"current" | "history">("current")
  const [isTimelineExpanded, setIsTimelineExpanded] = useState(false)

  const toggleAction = (id: number) => {
    setExpandedActions(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  const actions = timeframe === "3month" ? strategicActions.threeMonth : strategicActions.sixMonth
  const forecastData = timeframe === "3month" ? threeMonthForecast.revenue : sixMonthForecast.revenue

  const selectedWeekData = selectedWeek === "current" ? null : weeklyHistory.find(w => w.weekId === selectedWeek)

  return (
    <div className="min-h-screen">
      <PortalHeader
        title="B2B Strategic Insights"
        subtitle="B2B 기업 전략 인사이트 - 3개월/6개월 액션 플랜"
      />

      <div className="p-6 space-y-6">
        {/* Week Selector & View Toggle */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5 text-amber-400" />
                <h2 className="text-sm font-medium">주간 인사이트 기록</h2>
                {viewMode === "current" && (
                  <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/30 text-xs">
                    W06 진행 중
                  </Badge>
                )}
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                <Select value={selectedWeek} onValueChange={(v) => {
                  setSelectedWeek(v)
                  setViewMode(v === "current" ? "current" : "history")
                }}>
                  <SelectTrigger className="w-[280px]">
                    <SelectValue placeholder="주차 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="current">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                        현재 (최신 인사이트)
                      </div>
                    </SelectItem>
                    {weeklyHistory.map((week) => (
                      <SelectItem key={week.weekId} value={week.weekId}>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3 h-3 text-muted-foreground" />
                          {week.weekLabel}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {viewMode === "history" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedWeek("current")
                      setViewMode("current")
                    }}
                    className="shrink-0"
                  >
                    <span className="w-4 h-4 mr-1">←</span>
                    최신으로 돌아가기
                  </Button>
                )}
              </div>
            </div>

            {/* Current Week Summary - Always visible when in current mode */}
            {viewMode === "current" && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/30">
                    2025년 2월 2주차 (2/10 - 2/16) - 현재
                  </Badge>
                  <span className="text-xs text-muted-foreground">마지막 업데이트: 오늘 11:20</span>
                </div>
                
                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  <div className="bg-gradient-to-br from-amber-500/10 to-transparent rounded-lg p-3 border border-amber-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign className="w-4 h-4 text-amber-400" />
                      <span className="text-xs text-muted-foreground">주간 매출</span>
                    </div>
                    <div className="text-lg font-bold">₩425M</div>
                    <div className="flex items-center gap-1 text-xs text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      전주 대비 +2.4%
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-green-500/10 to-transparent rounded-lg p-3 border border-green-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 className="w-4 h-4 text-green-400" />
                      <span className="text-xs text-muted-foreground">활성 계정</span>
                    </div>
                    <div className="text-lg font-bold">267개</div>
                    <div className="flex items-center gap-1 text-xs text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      신규 2개 계약
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-red-500/10 to-transparent rounded-lg p-3 border border-red-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                      <span className="text-xs text-muted-foreground">위험 계정</span>
                    </div>
                    <div className="text-lg font-bold">3개</div>
                    <div className="flex items-center gap-1 text-xs text-red-400">
                      <AlertTriangle className="w-3 h-3" />
                      긴급 대응 필요
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-cyan-500/10 to-transparent rounded-lg p-3 border border-cyan-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <Briefcase className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs text-muted-foreground">파이프라인</span>
                    </div>
                    <div className="text-lg font-bold">₩450M</div>
                    <div className="flex items-center gap-1 text-xs text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      Win Rate 36%
                    </div>
                  </div>
                </div>

                {/* This Week's Key Insights */}
                <div className="bg-secondary/30 rounded-lg p-4">
                  <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-400" />
                    금주 핵심 인사이트
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Samsung 캠퍼스 계약 갱신 완료</p>
                          <p className="text-xs text-muted-foreground">2년 장기 계약으로 전환, 연간 ₩420M 확보</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Medical 신규 계약 2건</p>
                          <p className="text-xs text-muted-foreground">서울아산병원, 강북삼성병원 계약 체결</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Marriott 이탈 위기 지속</p>
                          <p className="text-xs text-muted-foreground">본사 GM 미팅 스케줄링 완료, 개선안 제시 예정</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">Hotel 세그먼트 역성장 지속</p>
                          <p className="text-xs text-muted-foreground">YoY -3.2%, 프리미엄 서비스 차별화 전략 수립 중</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Progress This Week */}
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-green-400">완료된 액션</span>
                      <Badge className="bg-green-500/20 text-green-400 text-xs">2건</Badge>
                    </div>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      <li className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-400" /> Samsung 계약 갱신</li>
                      <li className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-400" /> Lost Deal 분석 완료</li>
                    </ul>
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-amber-400">진행 중 액션</span>
                      <Badge className="bg-amber-500/20 text-amber-400 text-xs">3건</Badge>
                    </div>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      <li className="flex items-center gap-1"><Clock className="w-3 h-3 text-amber-400" /> Marriott 대응 (60%)</li>
                      <li className="flex items-center gap-1"><Clock className="w-3 h-3 text-amber-400" /> Enterprise 타겟 리스트 (85%)</li>
                    </ul>
                  </div>
                  <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-cyan-400">신규 액션</span>
                      <Badge className="bg-cyan-500/20 text-cyan-400 text-xs">2건</Badge>
                    </div>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      <li className="flex items-center gap-1"><Zap className="w-3 h-3 text-cyan-400" /> Lotte Hotel 품질 점검</li>
                      <li className="flex items-center gap-1"><Zap className="w-3 h-3 text-cyan-400" /> 제안서 템플릿 개편</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Week Summary Strip */}
            {viewMode === "history" && selectedWeekData && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/30">
                    {selectedWeekData.weekLabel}
                  </Badge>
                  <span className="text-xs text-muted-foreground">기록일: {selectedWeekData.createdAt}</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-secondary/30 rounded-lg p-3">
                    <div className="text-xs text-muted-foreground mb-1">핵심 인사이트</div>
                    <div className="text-sm font-medium">{selectedWeekData.summary.keyInsight}</div>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-3">
                    <div className="text-xs text-muted-foreground mb-1">목표 달성률</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-amber-400">{selectedWeekData.summary.achievement}%</span>
                      <span className="text-xs text-muted-foreground">
                        ({selectedWeekData.summary.actualRevenue} / {selectedWeekData.summary.targetRevenue})
                      </span>
                    </div>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-3">
                    <div className="text-xs text-muted-foreground mb-1">액션 현황</div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-green-400" />
                        <span className="text-sm font-medium">{selectedWeekData.summary.completedActions}건 완료</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4 text-amber-400" />
                        <span className="text-sm font-medium">{selectedWeekData.summary.newActions}건 신규</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-secondary/30 rounded-lg p-3">
                    <div className="text-xs text-muted-foreground mb-1">주요 하이라이트</div>
                    <div className="space-y-1">
                      {selectedWeekData.highlights.map((h, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs">
                          <HighlightBadge type={h.type} />
                          <span className="text-muted-foreground truncate">{h.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Weekly History Timeline - Collapsible */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <button
              onClick={() => setIsTimelineExpanded(!isTimelineExpanded)}
              className="w-full flex items-center justify-between hover:opacity-80 transition-opacity"
            >
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                누적 주간 기록 (최근 5주)
                <Badge variant="outline" className="bg-secondary/50 text-muted-foreground text-xs ml-2">
                  {weeklyHistory.length}건
                </Badge>
              </CardTitle>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-xs">{isTimelineExpanded ? "접기" : "펼치기"}</span>
                {isTimelineExpanded ? (
                  <span className="w-4 h-4">▲</span>
                ) : (
                  <span className="w-4 h-4">▼</span>
                )}
              </div>
            </button>
          </CardHeader>
          {isTimelineExpanded && (
            <CardContent>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
                
                <div className="space-y-4">
                  {weeklyHistory.map((week, idx) => (
                    <div
                      key={week.weekId}
                      className={`relative pl-10 cursor-pointer transition-colors ${
                        selectedWeek === week.weekId ? "opacity-100" : "opacity-70 hover:opacity-100"
                      }`}
                      onClick={() => {
                        setSelectedWeek(week.weekId)
                        setViewMode("history")
                      }}
                    >
                      {/* Timeline dot */}
                      <div className={`absolute left-2.5 top-2 w-3 h-3 rounded-full border-2 ${
                        selectedWeek === week.weekId
                          ? "bg-amber-400 border-amber-400"
                          : "bg-background border-muted-foreground"
                      }`} />
                    
                    <div className={`p-3 rounded-lg border transition-colors ${
                      selectedWeek === week.weekId
                        ? "bg-amber-500/10 border-amber-500/30"
                        : "bg-secondary/20 border-transparent hover:border-border"
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{week.weekLabel}</span>
                          {idx === 0 && (
                            <Badge variant="outline" className="text-[10px] bg-green-500/10 text-green-400 border-green-500/30">
                              최신
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground">{week.createdAt}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{week.summary.keyInsight}</p>
                      <div className="flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-1">
                          <Target className="w-3 h-3 text-amber-400" />
                          <span>달성률 {week.summary.achievement}%</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-green-400" />
                          <span>{week.summary.completedActions}건 완료</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Zap className="w-3 h-3 text-amber-400" />
                          <span>{week.summary.newActions}건 신규</span>
                        </div>
                      </div>
                    </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          )}
        </Card>

      {/* Time Period Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Building2 className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-semibold">B2B 기업 고객 성장 전략</h2>
          {viewMode === "history" && (
            <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/30">
              과거 기록 조회 중
            </Badge>
          )}
        </div>
        <Tabs value={timeframe} onValueChange={(v) => setTimeframe(v as "3month" | "6month")}>
          <TabsList className="h-9">
            <TabsTrigger value="3month" className="text-sm">3개월 전망</TabsTrigger>
            <TabsTrigger value="6month" className="text-sm">6개월 전망</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Executive Summary */}
      <Card className="bg-gradient-to-r from-amber-500/10 via-card to-card border-amber-500/30">
        <CardContent className="p-5">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-2 space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <Target className="w-4 h-4 text-amber-400" />
                핵심 요약
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {timeframe === "3month" ? (
                  <>
                    향후 3개월간 <span className="text-red-400 font-medium">위험 계정 2건 이탈 방지</span>와 
                    <span className="text-amber-400 font-medium"> 계약 갱신율 96% 달성</span>이 최우선 과제입니다.
                    Win Rate 40% 달성 시 <span className="text-green-400 font-medium">5월 매출 ₩1.95B</span> 가능하며,
                    낙관적 시나리오에서 ₩2.1B까지 상향 가능합니다.
                  </>
                ) : (
                  <>
                    향후 6개월간 <span className="text-amber-400 font-medium">Enterprise 세그먼트 공략</span>과 
                    <span className="text-cyan-400 font-medium"> Hotel 역성장 전환</span>이 핵심 전략입니다.
                    목표 달성 시 <span className="text-green-400 font-medium">8월 매출 ₩2.32B</span>,
                    신규 시장 진출 성공 시 ₩2.6B 달성이 가능합니다.
                  </>
                )}
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">목표 매출 (기준안)</div>
              <div className="text-2xl font-bold text-amber-400">
                {timeframe === "3month" ? "₩1.95B" : "₩2.32B"}
              </div>
              <div className="text-xs text-green-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                전월 대비 +{timeframe === "3month" ? "14.7" : "36.5"}%
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-xs text-muted-foreground">필요 액션</div>
              <div className="text-2xl font-bold">{actions.length}건</div>
              <div className="text-xs text-red-400 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                {actions.filter(a => a.priority === "critical").length}건 긴급
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* At-Risk Accounts Alert (3month only) */}
      {timeframe === "3month" && (
        <Card className="bg-card border-red-500/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              위험 계정 긴급 대응 필요
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {atRiskAccounts.map((account, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 rounded-lg bg-red-500/5 border border-red-500/20">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{account.name}</span>
                      <Badge variant="outline" className="text-[10px]">{account.segment}</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {account.contractValue} | 갱신: {account.renewalDate}
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {account.issues.map((issue, i) => (
                        <Badge key={i} variant="outline" className="text-[10px] bg-red-500/10 text-red-400 border-red-500/20">
                          {issue}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="text-center shrink-0">
                    <div className="text-xs text-muted-foreground mb-1">Health</div>
                    <div className={`text-lg font-bold ${account.health < 40 ? "text-red-400" : "text-amber-400"}`}>
                      {account.health}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs text-muted-foreground mb-1">권장 액션</div>
                    <div className="text-xs font-medium text-amber-400">{account.action}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Forecast Chart & Scenario Analysis */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Revenue Forecast */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-amber-400" />
              매출 전망 (₩B)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={forecastData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorActualB2B" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={CHART_COLORS.amber} stopOpacity={0.4} />
                      <stop offset="95%" stopColor={CHART_COLORS.amber} stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorForecastB2B" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={CHART_COLORS.purple} stopOpacity={0.4} />
                      <stop offset="95%" stopColor={CHART_COLORS.purple} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} domain={[1.4, 3.0]} tickFormatter={(v) => `₩${v}B`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px" }}
                    formatter={(value: number) => [`₩${value}B`, ""]}
                  />
                  <Area type="monotone" dataKey="actual" stroke={CHART_COLORS.amber} strokeWidth={2} fill="url(#colorActualB2B)" name="실적" />
                  <Area type="monotone" dataKey="forecast" stroke={CHART_COLORS.purple} strokeWidth={2} strokeDasharray="5 5" fill="url(#colorForecastB2B)" name="예측" />
                  <Line type="monotone" dataKey="target" stroke={CHART_COLORS.positive} strokeWidth={2} strokeDasharray="6 3" dot={{ r: 3, fill: CHART_COLORS.positive, stroke: CHART_COLORS.positive }} name="목표" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-amber-400" />
                <span className="text-muted-foreground">실적</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-purple-400" />
                <span className="text-muted-foreground">예측</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-green-400" />
                <span className="text-muted-foreground">목표</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scenario Analysis */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              시나리오 분석
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={scenarioData.slice(0, timeframe === "3month" ? 3 : 6)} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} domain={[1.4, 3.0]} tickFormatter={(v) => `₩${v}B`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px" }}
                    formatter={(value: number) => [`₩${value}B`, ""]}
                  />
                  <Line type="monotone" dataKey="optimistic" stroke={CHART_COLORS.positive} strokeWidth={2} dot={{ r: 4 }} name="낙관적" />
                  <Line type="monotone" dataKey="base" stroke={CHART_COLORS.amber} strokeWidth={2} dot={{ r: 4 }} name="기준안" />
                  <Line type="monotone" dataKey="pessimistic" stroke={CHART_COLORS.negative} strokeWidth={2} dot={{ r: 4 }} name="비관적" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-green-400" />
                <span className="text-muted-foreground">낙관적</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-amber-400" />
                <span className="text-muted-foreground">기준안</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-0.5 bg-red-400" />
                <span className="text-muted-foreground">비관적</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Strategic Actions */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          <Zap className="w-4 h-4 text-amber-400" />
          추천 액션 플랜
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {actions.map((action) => (
            <ActionCard
              key={action.id}
              action={action}
              expanded={expandedActions.includes(action.id)}
              onToggle={() => toggleAction(action.id)}
            />
          ))}
        </div>
      </div>

      {/* Pipeline & Segment Analysis */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Pipeline Opportunities */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Handshake className="w-4 h-4 text-amber-400" />
              파이프라인 단계별 기회
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {pipelineOpportunities.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30">
                  <div className="w-24 shrink-0">
                    <span className="text-sm font-medium">{item.stage}</span>
                    <div className="text-xs text-muted-foreground">{item.count}건</div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-amber-400">{item.value}</span>
                      <span className="text-xs text-muted-foreground">전환율 {item.conversion}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.action}</p>
                  </div>
                  <PriorityBadge priority={item.priority} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Segment Strategy */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Building2 className="w-4 h-4 text-amber-400" />
              세그먼트별 전략
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {segmentStrategy.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-secondary/30">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{item.segment}</span>
                      <StatusIndicator status={item.status} />
                    </div>
                    <span className="text-sm font-semibold">{item.currentRevenue}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mb-2 text-xs">
                    <div>
                      <span className="text-muted-foreground">YoY</span>
                      <div className={item.yoy >= 0 ? "text-green-400" : "text-red-400"}>
                        {item.yoy >= 0 ? "+" : ""}{item.yoy}%
                      </div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">유지율</span>
                      <div>{item.retention}%</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">목표 성장</span>
                      <div className="text-amber-400">{item.targetGrowth}</div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-foreground">전략:</span> {item.strategy}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Risk Factors */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            리스크 요인 및 대응
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {riskFactors.map((item, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-secondary/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{item.risk}</span>
                    <Badge 
                      variant="outline" 
                      className={
                        item.probability === "높음" 
                          ? "bg-red-500/10 text-red-400 border-red-500/30 text-[10px]" 
                          : item.probability === "중간"
                          ? "bg-amber-500/10 text-amber-400 border-amber-500/30 text-[10px]"
                          : "bg-blue-500/10 text-blue-400 border-blue-500/30 text-[10px]"
                      }
                    >
                      {item.probability}
                    </Badge>
                  </div>
                  <span className="text-sm text-red-400 font-medium">{item.impact}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-1">
                  <span className="text-foreground">대응:</span> {item.mitigation}
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="text-foreground">시점:</span> {item.timeline}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}
