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
  Smartphone,
  UserPlus,
  RefreshCw,
  ShoppingCart,
  Bell,
  Star,
  Download,
  History,
  Calendar,
  ChevronLeft,
  FileText,
  Activity,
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
} from "recharts"

// Chart colors
const CHART_COLORS = {
  primary: "#22d3ee",
  secondary: "#a3a3a3",
  positive: "#4ade80",
  warning: "#facc15",
  negative: "#f87171",
  purple: "#a78bfa",
  grid: "#333333",
  axis: "#737373",
}

// Weekly history data (mock) for O2O
const weeklyHistory = [
  {
    weekId: "2025-W06",
    weekLabel: "2025년 2월 1주차 (2/3 - 2/9)",
    createdAt: "2025-02-09",
    summary: {
      keyInsight: "MAU 성장률 18%로 목표 초과, 리텐션 개선 필요",
      completedActions: 2,
      newActions: 3,
      targetRevenue: "₩3.3B",
      actualRevenue: "₩3.2B",
      achievement: 97.0,
    },
    highlights: [
      { type: "success", text: "신규 사용자 획득 캠페인 CTR 4.2% 달성" },
      { type: "warning", text: "Week 4 리텐션 49%로 목표 미달" },
      { type: "action", text: "푸시 알림 최적화 테스트 시작" },
    ],
  },
  {
    weekId: "2025-W05",
    weekLabel: "2025년 1월 5주차 (1/27 - 2/2)",
    createdAt: "2025-02-02",
    summary: {
      keyInsight: "앱 전환율 3%p 개선, 결제 단계 간소화 효과",
      completedActions: 3,
      newActions: 2,
      targetRevenue: "₩3.1B",
      actualRevenue: "₩3.0B",
      achievement: 96.8,
    },
    highlights: [
      { type: "success", text: "결제 전환율 45%→48%로 개선" },
      { type: "info", text: "구독 서비스 베타 테스트 착수" },
      { type: "warning", text: "CAC 전월 대비 8% 상승" },
    ],
  },
  {
    weekId: "2025-W04",
    weekLabel: "2025년 1월 4주차 (1/20 - 1/26)",
    createdAt: "2025-01-26",
    summary: {
      keyInsight: "인플루언서 마케팅 ROI 3.2배로 효과적",
      completedActions: 2,
      newActions: 1,
      targetRevenue: "₩3.0B",
      actualRevenue: "₩2.95B",
      achievement: 98.3,
    },
    highlights: [
      { type: "success", text: "인플루언서 캠페인 신규 가입 +12K" },
      { type: "success", text: "앱 스토어 평점 4.6 유지" },
      { type: "action", text: "지역 확장 파트너십 검토 중" },
    ],
  },
  {
    weekId: "2025-W03",
    weekLabel: "2025년 1월 3주차 (1/13 - 1/19)",
    createdAt: "2025-01-19",
    summary: {
      keyInsight: "첫 주문 할인 쿠폰 사용률 65%로 높음",
      completedActions: 4,
      newActions: 2,
      targetRevenue: "₩2.9B",
      actualRevenue: "₩2.88B",
      achievement: 99.3,
    },
    highlights: [
      { type: "success", text: "첫 주문 전환율 32%→35%로 상승" },
      { type: "info", text: "AI 추천 알고리즘 테스트 완료" },
      { type: "warning", text: "배송 지연 CS 5% 증가" },
    ],
  },
  {
    weekId: "2025-W02",
    weekLabel: "2025년 1월 2주차 (1/6 - 1/12)",
    createdAt: "2025-01-12",
    summary: {
      keyInsight: "신년 프로모션으로 DAU 최고치 경신",
      completedActions: 3,
      newActions: 3,
      targetRevenue: "₩2.8B",
      actualRevenue: "₩2.85B",
      achievement: 101.8,
    },
    highlights: [
      { type: "success", text: "DAU 45K로 역대 최고치" },
      { type: "success", text: "재주문율 58%로 안정" },
      { type: "info", text: "Q1 그로스 전략 확정" },
    ],
  },
]

// 3-month forecast data for O2O
const threeMonthForecast = {
  revenue: [
    { month: "1월", actual: 3.0, forecast: null, target: 3.4 },
    { month: "2월", actual: 3.2, forecast: null, target: 3.7 },
    { month: "3월", actual: null, forecast: 3.5, target: 4.1, low: 3.2, high: 3.8 },
    { month: "4월", actual: null, forecast: 3.8, target: 4.5, low: 3.4, high: 4.2 },
    { month: "5월", actual: null, forecast: 4.2, target: 5.0, low: 3.7, high: 4.7 },
  ],
  userGrowth: [
    { month: "1월", actual: 285, forecast: null },
    { month: "2월", actual: 312, forecast: null },
    { month: "3월", actual: null, forecast: 342 },
    { month: "4월", actual: null, forecast: 378 },
    { month: "5월", actual: null, forecast: 420 },
  ],
}

// 6-month forecast data
const sixMonthForecast = {
  revenue: [
    { month: "1월", actual: 3.0, forecast: null, target: 3.4 },
    { month: "2월", actual: 3.2, forecast: null, target: 3.7 },
    { month: "3월", actual: null, forecast: 3.5, target: 4.1 },
    { month: "4월", actual: null, forecast: 3.8, target: 4.5 },
    { month: "5월", actual: null, forecast: 4.2, target: 5.0 },
    { month: "6월", actual: null, forecast: 4.6, target: 5.5 },
    { month: "7월", actual: null, forecast: 5.0, target: 6.0 },
    { month: "8월", actual: null, forecast: 5.5, target: 6.6 },
  ],
}

// Strategic actions for O2O
const strategicActions = {
  threeMonth: [
    {
      id: 1,
      priority: "critical",
      category: "사용자 획득",
      title: "신규 사용자 획득 캠페인 강화",
      description: "현재 MAU 성장률 15%에서 목표 25%로 상향. 디지털 광고 및 리퍼럴 프로그램 확대 필요",
      impact: "MAU +40K, 매출 +₩380M/월",
      deadline: "4월 말",
      progress: 25,
      metrics: [
        { label: "현재 MAU", value: "185K", status: "neutral" },
        { label: "목표 MAU", value: "250K", status: "positive" },
        { label: "CAC 목표", value: "₩6,500", status: "neutral" },
      ],
      nextSteps: [
        "퍼포먼스 마케팅 예산 150% 증액 (3월)",
        "친구 초대 리워드 ₩5,000→₩8,000 상향",
        "인스타그램/틱톡 인플루언서 협업 확대",
      ],
    },
    {
      id: 2,
      priority: "critical",
      category: "리텐션",
      title: "Week 4 리텐션 60% 달성 프로젝트",
      description: "현재 Week 4 리텐션 49%로 목표 60% 대비 11%p 부족. 온보딩 및 재방문 유도 개선 필요",
      impact: "LTV +₩28,000, 수익성 +19%",
      deadline: "4월 중순",
      progress: 35,
      metrics: [
        { label: "현재 W4 리텐션", value: "49%", status: "warning" },
        { label: "목표 W4 리텐션", value: "60%", status: "positive" },
        { label: "이탈 주 원인", value: "가격", status: "negative" },
      ],
      nextSteps: [
        "첫 주문 후 7일 내 리마인드 푸시 자동화",
        "3회 주문 완료 시 구독 전환 제안",
        "이탈 예측 모델 기반 선제적 쿠폰 발송",
      ],
    },
    {
      id: 3,
      priority: "high",
      category: "전환율",
      title: "앱 내 전환율 최적화",
      description: "Browse→Cart 전환율 45%에서 55%로 개선. 서비스 추천 알고리즘 및 UI/UX 개선 필요",
      impact: "주문 건수 +22%",
      deadline: "5월 초",
      progress: 40,
      metrics: [
        { label: "현재 전환율", value: "45%", status: "warning" },
        { label: "목표 전환율", value: "55%", status: "positive" },
        { label: "장바구니 이탈률", value: "38%", status: "negative" },
      ],
      nextSteps: [
        "서비스 추천 개인화 알고리즘 도입 (3월)",
        "결제 단계 간소화 (3단계→2단계)",
        "장바구니 이탈 시 실시간 팝업 쿠폰",
      ],
    },
  ],
  sixMonth: [
    {
      id: 4,
      priority: "critical",
      category: "구독 모델",
      title: "정기 구독 서비스 본격 확대",
      description: "현재 구독 비율 12%에서 30%로 확대. 안정적 반복 매출 확보 및 고객 락인 효과",
      impact: "MRR ₩1.5B→₩3.8B",
      deadline: "8월 말",
      progress: 20,
      metrics: [
        { label: "현재 구독 비율", value: "12%", status: "warning" },
        { label: "목표 구독 비율", value: "30%", status: "positive" },
        { label: "구독 ARPU", value: "₩38,500", status: "positive" },
      ],
      nextSteps: [
        "구독 플랜 3종 출시 (Basic/Plus/Premium)",
        "연간 구독 시 20% 할인 프로모션",
        "구독자 전용 무료 배송 혜택 추가",
      ],
    },
    {
      id: 5,
      priority: "high",
      category: "지역 확장",
      title: "수도권 외 지역 서비스 확대",
      description: "현재 서울/경기 집중에서 부산, 대구, 대전으로 서비스 확장. 신규 시장 선점",
      impact: "신규 사용자 +80K, 매출 +₩650M/월",
      deadline: "7월 말",
      progress: 15,
      metrics: [
        { label: "확장 목표 도시", value: "3개", status: "neutral" },
        { label: "파트너 세탁소", value: "협의 중", status: "warning" },
        { label: "예상 초기 투자", value: "₩2.1B", status: "neutral" },
      ],
      nextSteps: [
        "부산/대구/대전 파트너 세탁소 계약 (3-4월)",
        "지역별 운영 인력 채용 및 교육 (5월)",
        "지역 맞춤 론칭 마케팅 캠페인 (6-7월)",
      ],
    },
    {
      id: 6,
      priority: "high",
      category: "AI/자동화",
      title: "AI 기반 수요 예측 및 운영 최적화",
      description: "머신러닝 기반 수요 예측으로 픽업/배송 최적화 및 운영 효율 향상",
      impact: "배송 비용 -18%, CS 응답 시간 -40%",
      deadline: "8월 말",
      progress: 30,
      metrics: [
        { label: "예측 정확도 목표", value: "92%", status: "positive" },
        { label: "배송 최적화율", value: "현재 72%", status: "warning" },
        { label: "AI 챗봇 도입", value: "개발 중", status: "neutral" },
      ],
      nextSteps: [
        "과거 2년 주문 데이터 분석 및 모델 학습 (3-4월)",
        "파일럿 지역 3개 선정 및 테스트 (5-6월)",
        "AI 챗봇 CS 시스템 구축 (6-8월)",
      ],
    },
  ],
}

// User Growth Funnel Analysis
const funnelOpportunities = [
  {
    stage: "앱 설치",
    current: "2.1M",
    target: "3.5M",
    gap: "+67%",
    action: "ASO 최적화 및 광고 확대",
    priority: "high",
  },
  {
    stage: "회원 가입",
    current: "45%",
    target: "55%",
    gap: "+10%p",
    action: "소셜 로그인 간소화",
    priority: "medium",
  },
  {
    stage: "첫 주문",
    current: "32%",
    target: "45%",
    gap: "+13%p",
    action: "첫 주문 50% 할인 쿠폰",
    priority: "critical",
  },
  {
    stage: "재주문",
    current: "58%",
    target: "70%",
    gap: "+12%p",
    action: "재주문 리마인드 자동화",
    priority: "high",
  },
  {
    stage: "구독 전환",
    current: "12%",
    target: "30%",
    gap: "+18%p",
    action: "구독 혜택 강화",
    priority: "critical",
  },
]

// Risk factors for O2O
const riskFactors = [
  {
    risk: "경쟁사 공격적 프로모션",
    probability: "높음",
    impact: "CAC +35%",
    mitigation: "차별화 서비스, 브랜드 충성도 강화",
    timeline: "지속적",
  },
  {
    risk: "배송 비용 상승",
    probability: "높음",
    impact: "마진 -3.5%p",
    mitigation: "물류 효율화, 거점 확대",
    timeline: "6개월 내",
  },
  {
    risk: "앱 스토어 정책 변경",
    probability: "중간",
    impact: "수수료 +2%p",
    mitigation: "웹앱/PWA 병행 운영",
    timeline: "연간",
  },
  {
    risk: "개인정보 규제 강화",
    probability: "중간",
    impact: "마케팅 효율 -15%",
    mitigation: "퍼스트파티 데이터 강화",
    timeline: "연간",
  },
]

// Scenario comparison for O2O
const scenarioData = [
  { month: "3월", base: 3.5, optimistic: 3.8, pessimistic: 3.2 },
  { month: "4월", base: 3.8, optimistic: 4.2, pessimistic: 3.4 },
  { month: "5월", base: 4.2, optimistic: 4.7, pessimistic: 3.7 },
  { month: "6월", base: 4.6, optimistic: 5.2, pessimistic: 4.0 },
  { month: "7월", base: 5.0, optimistic: 5.8, pessimistic: 4.3 },
  { month: "8월", base: 5.5, optimistic: 6.5, pessimistic: 4.6 },
]

// Cohort improvement targets
const cohortTargets = [
  { week: "Week 1", current: 100, target: 100, gap: 0 },
  { week: "Week 2", current: 72, target: 78, gap: 6 },
  { week: "Week 4", current: 49, target: 60, gap: 11 },
  { week: "Week 8", current: 41, target: 52, gap: 11 },
  { week: "Week 12", current: 36, target: 48, gap: 12 },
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
    <Card className="bg-card border-border hover:border-cyan-500/30 transition-colors">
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
            <div className="text-sm font-semibold text-cyan-400">{action.impact}</div>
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
            <ChevronRight className={`w-4 h-4 transition-transform ${expanded ? "rotate-90" : ""}`} />
            다음 단계 ({action.nextSteps.length})
          </button>
          {expanded && (
            <ul className="mt-2 space-y-1.5 ml-6">
              {action.nextSteps.map((step, idx) => (
                <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                  <span className="text-cyan-400 mt-0.5">•</span>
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

export default function O2OInsightsPage() {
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
        title="O2O Strategic Insights"
        subtitle="비대면 O2O 전략 인사이트 - 3개월/6개월 액션 플랜"
      />

      <div className="p-6 space-y-6">
        {/* Week Selector & View Toggle */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5 text-cyan-400" />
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
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    최신으로 돌아가기
                  </Button>
                )}
              </div>
            </div>

            {/* Current Week Summary - Always visible when in current mode */}
            {viewMode === "current" && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30">
                    2025년 2월 2주차 (2/10 - 2/16) - 현재
                  </Badge>
                  <span className="text-xs text-muted-foreground">마지막 업데이트: 오늘 10:15</span>
                </div>
                
                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  <div className="bg-gradient-to-br from-cyan-500/10 to-transparent rounded-lg p-3 border border-cyan-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs text-muted-foreground">MAU</span>
                    </div>
                    <div className="text-lg font-bold">192K</div>
                    <div className="flex items-center gap-1 text-xs text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      전주 대비 +3.8%
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-green-500/10 to-transparent rounded-lg p-3 border border-green-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <RefreshCw className="w-4 h-4 text-green-400" />
                      <span className="text-xs text-muted-foreground">W4 리텐션</span>
                    </div>
                    <div className="text-lg font-bold">51.2%</div>
                    <div className="flex items-center gap-1 text-xs text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      +2.2%p 개선
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-amber-500/10 to-transparent rounded-lg p-3 border border-amber-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <ShoppingCart className="w-4 h-4 text-amber-400" />
                      <span className="text-xs text-muted-foreground">전환율</span>
                    </div>
                    <div className="text-lg font-bold">46.8%</div>
                    <div className="flex items-center gap-1 text-xs text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      +1.8%p 개선
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/10 to-transparent rounded-lg p-3 border border-purple-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <Star className="w-4 h-4 text-purple-400" />
                      <span className="text-xs text-muted-foreground">구독 비율</span>
                    </div>
                    <div className="text-lg font-bold">13.5%</div>
                    <div className="flex items-center gap-1 text-xs text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      +1.5%p 증가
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
                          <p className="text-sm font-medium">푸시 알림 최적화 효과</p>
                          <p className="text-xs text-muted-foreground">개인화 푸시 오픈율 28%→35%로 상승, 재방문율 개선</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">구독 플랜 베타 반응 긍정적</p>
                          <p className="text-xs text-muted-foreground">Plus 플랜 전환율 8.5%, 예상치 6% 초과</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">CAC 상승 추세 지속</p>
                          <p className="text-xs text-muted-foreground">퍼포먼스 광고 CPA ₩6,800→₩7,200, 채널 다변화 필요</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">배송 지연 CS 증가</p>
                          <p className="text-xs text-muted-foreground">성수기 물량 증가로 배송 지연 CS +12%, 파트너 확대 논의</p>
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
                      <li className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-400" /> 푸시 알림 A/B 테스트 완료</li>
                      <li className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-400" /> 결제 단계 간소화 배포</li>
                    </ul>
                  </div>
                  <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-cyan-400">진행 중 액션</span>
                      <Badge className="bg-cyan-500/20 text-cyan-400 text-xs">3건</Badge>
                    </div>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      <li className="flex items-center gap-1"><Clock className="w-3 h-3 text-cyan-400" /> 리퍼럴 리워드 상향 (80%)</li>
                      <li className="flex items-center gap-1"><Clock className="w-3 h-3 text-cyan-400" /> AI 추천 모델 개발 (55%)</li>
                    </ul>
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-amber-400">신규 액션</span>
                      <Badge className="bg-amber-500/20 text-amber-400 text-xs">2건</Badge>
                    </div>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      <li className="flex items-center gap-1"><Zap className="w-3 h-3 text-amber-400" /> 배송 파트너 추가 협의</li>
                      <li className="flex items-center gap-1"><Zap className="w-3 h-3 text-amber-400" /> 부산 지역 파일럿 기획</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Week Summary Strip */}
            {viewMode === "history" && selectedWeekData && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30">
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
                      <span className="text-xl font-bold text-cyan-400">{selectedWeekData.summary.achievement}%</span>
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

        {/* Time Period Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Smartphone className="w-5 h-5 text-cyan-400" />
            <h2 className="text-lg font-semibold">O2O 디지털 성장 전략</h2>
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
        <Card className="bg-gradient-to-r from-cyan-500/10 via-card to-card border-cyan-500/30">
          <CardContent className="p-5">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div className="lg:col-span-2 space-y-3">
                <h3 className="font-semibold flex items-center gap-2">
                  <Target className="w-4 h-4 text-cyan-400" />
                  핵심 요약
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {timeframe === "3month" ? (
                    <>
                      향후 3개월간 <span className="text-cyan-400 font-medium">신규 사용자 획득</span>과 
                      <span className="text-amber-400 font-medium"> Week 4 리텐션 개선</span>이 최우선 과제입니다.
                      MAU 250K 달성 시 <span className="text-green-400 font-medium">5월 매출 ₩4.2B</span> 가능하며,
                      적극적 투자 시 ₩4.7B까지 상향 가능합니다.
                    </>
                  ) : (
                    <>
                      향후 6개월간 <span className="text-cyan-400 font-medium">구독 모델 확대</span>와 
                      <span className="text-amber-400 font-medium"> 수도권 외 지역 확장</span>이 핵심 전략입니다.
                      목표 달성 시 <span className="text-green-400 font-medium">8월 매출 ₩5.5B</span>,
                      낙관적 시나리오에서 ₩6.5B 달성이 가능합니다.
                    </>
                  )}
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground">목표 매출 (기준안)</div>
                <div className="text-2xl font-bold text-cyan-400">
                  {timeframe === "3month" ? "₩4.2B" : "₩5.5B"}
                </div>
                <div className="text-xs text-green-400 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  전월 대비 +{timeframe === "3month" ? "31.3" : "71.9"}%
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground">필요 액션</div>
                <div className="text-2xl font-bold">{actions.length}건</div>
                <div className="text-xs text-amber-400 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  {actions.filter(a => a.priority === "critical").length}건 긴급
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Forecast Chart & Scenario Analysis */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Revenue Forecast */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                매출 전망 (₩B)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={forecastData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorActualO2O" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.4} />
                        <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorForecastO2O" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={CHART_COLORS.purple} stopOpacity={0.4} />
                        <stop offset="95%" stopColor={CHART_COLORS.purple} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} domain={[2, 8]} tickFormatter={(v) => `₩${v}B`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px" }}
                      formatter={(value: number) => [`₩${value}B`, ""]}
                    />
                    <Area type="monotone" dataKey="actual" stroke={CHART_COLORS.primary} strokeWidth={2} fill="url(#colorActualO2O)" name="실적" />
                    <Area type="monotone" dataKey="forecast" stroke={CHART_COLORS.purple} strokeWidth={2} strokeDasharray="5 5" fill="url(#colorForecastO2O)" name="예측" />
                    <Line type="monotone" dataKey="target" stroke={CHART_COLORS.positive} strokeWidth={2} strokeDasharray="6 3" dot={{ r: 3, fill: CHART_COLORS.positive, stroke: CHART_COLORS.positive }} name="목표" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-center gap-6 mt-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 bg-cyan-400" />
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
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} domain={[2, 8]} tickFormatter={(v) => `₩${v}B`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px" }}
                      formatter={(value: number) => [`₩${value}B`, ""]}
                    />
                    <Line type="monotone" dataKey="optimistic" stroke={CHART_COLORS.positive} strokeWidth={2} dot={{ r: 4 }} name="낙관적" />
                    <Line type="monotone" dataKey="base" stroke={CHART_COLORS.primary} strokeWidth={2} dot={{ r: 4 }} name="기준안" />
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
                  <div className="w-3 h-0.5 bg-cyan-400" />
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
            <Zap className="w-4 h-4 text-cyan-400" />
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

        {/* Funnel & Cohort Analysis */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Funnel Opportunities */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 text-cyan-400" />
                퍼널별 개선 기회
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {funnelOpportunities.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30">
                    <div className="w-20 shrink-0">
                      <span className="text-sm font-medium">{item.stage}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted-foreground">현재 {item.current}</span>
                        <span className="text-xs text-cyan-400">목표 {item.target}</span>
                      </div>
                      <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full"
                          style={{ width: `${parseInt(item.current) / parseInt(item.target) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="w-16 text-right shrink-0">
                      <span className="text-sm font-semibold text-amber-400">{item.gap}</span>
                    </div>
                    <PriorityBadge priority={item.priority} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cohort Retention Targets */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-cyan-400" />
                코호트 리텐션 개선 목표
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cohortTargets} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                    <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} domain={[0, 110]} tickFormatter={(v) => `${v}%`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px" }}
                      formatter={(value: number) => [`${value}%`, ""]}
                    />
                    <Bar dataKey="current" fill={CHART_COLORS.primary} radius={[4, 4, 0, 0]} name="현재" />
                    <Bar dataKey="target" fill={CHART_COLORS.positive} radius={[4, 4, 0, 0]} name="목표" opacity={0.5} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex items-center justify-center gap-6 mt-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-cyan-400" />
                  <span className="text-muted-foreground">현재 리텐션</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-green-400 opacity-50" />
                  <span className="text-muted-foreground">목표 리텐션</span>
                </div>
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
