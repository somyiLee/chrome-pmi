"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PortalHeader } from "@/components/portal/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Clock, Target, Zap, MapPin, Users, DollarSign, ArrowRight, Calendar, Building2, ChevronRight, ChevronDown, ChevronUp, Lightbulb, Flag, BarChart3, History, ChevronLeft, FileText, TrendingUp as TrendUp, Percent, Store, Activity } from "lucide-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
  LineChart,
  Line,
  Legend,
  ReferenceLine,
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

// Weekly history data (mock)
const weeklyHistory = [
  {
    weekId: "2025-W06",
    weekLabel: "2025년 2월 1주차 (2/3 - 2/9)",
    createdAt: "2025-02-09",
    summary: {
      keyInsight: "강남권 설비 가동률 94% 돌파, 긴급 확장 필요",
      completedActions: 3,
      newActions: 2,
      targetRevenue: "₩8.5B",
      actualRevenue: "₩8.1B",
      achievement: 95.3,
    },
    highlights: [
      { type: "success", text: "수원점 신규 오픈 완료" },
      { type: "warning", text: "부산 지역 SSSG -1.2% 지속" },
      { type: "action", text: "강남점 설비 발주 진행 중" },
    ],
  },
  {
    weekId: "2025-W05",
    weekLabel: "2025년 1월 5주차 (1/27 - 2/2)",
    createdAt: "2025-02-02",
    summary: {
      keyInsight: "1월 목표 달성, 설비 투자 ROI 분석 완료",
      completedActions: 2,
      newActions: 1,
      targetRevenue: "₩8.2B",
      actualRevenue: "₩8.1B",
      achievement: 98.8,
    },
    highlights: [
      { type: "success", text: "1월 매출 목표 98.8% 달성" },
      { type: "info", text: "경기남부 3개 점포 계약 완료" },
      { type: "warning", text: "에너지 비용 전월 대비 +5%" },
    ],
  },
  {
    weekId: "2025-W04",
    weekLabel: "2025년 1월 4주차 (1/20 - 1/26)",
    createdAt: "2025-01-26",
    summary: {
      keyInsight: "프리미엄 서비스 시범 운영 긍정적 반응",
      completedActions: 4,
      newActions: 2,
      targetRevenue: "₩8.0B",
      actualRevenue: "₩7.9B",
      achievement: 98.8,
    },
    highlights: [
      { type: "success", text: "프리미엄 서비스 고객 만족도 4.5/5" },
      { type: "success", text: "신규 가맹점 2개 오픈" },
      { type: "action", text: "IoT 설비 모니터링 파일럿 준비" },
    ],
  },
  {
    weekId: "2025-W03",
    weekLabel: "2025년 1월 3주차 (1/13 - 1/19)",
    createdAt: "2025-01-19",
    summary: {
      keyInsight: "겨울 성수기 대응 전략 효과 검증",
      completedActions: 3,
      newActions: 3,
      targetRevenue: "₩7.8B",
      actualRevenue: "₩7.85B",
      achievement: 100.6,
    },
    highlights: [
      { type: "success", text: "성수기 매출 목표 초과 달성" },
      { type: "info", text: "부산 지역 캠페인 기획 착수" },
      { type: "warning", text: "인건비 상승 압박 지속" },
    ],
  },
  {
    weekId: "2025-W02",
    weekLabel: "2025년 1월 2주차 (1/6 - 1/12)",
    createdAt: "2025-01-12",
    summary: {
      keyInsight: "신년 프로모션 효과로 신규 고객 15% 증가",
      completedActions: 2,
      newActions: 4,
      targetRevenue: "₩7.6B",
      actualRevenue: "₩7.7B",
      achievement: 101.3,
    },
    highlights: [
      { type: "success", text: "신규 고객 획득 15% 증가" },
      { type: "success", text: "앱 다운로드 22% 증가" },
      { type: "info", text: "Q1 전략 수립 완료" },
    ],
  },
]

// 3-month forecast data
const threeMonthForecast = {
  revenue: [
    { month: "1월", actual: 7.9, forecast: null, target: 8.4 },
    { month: "2월", actual: 8.1, forecast: null, target: 8.7 },
    { month: "3월", actual: null, forecast: 8.3, target: 9.2, low: 7.9, high: 8.7 },
    { month: "4월", actual: null, forecast: 8.5, target: 9.5, low: 8.0, high: 9.0 },
    { month: "5월", actual: null, forecast: 8.8, target: 9.9, low: 8.2, high: 9.4 },
  ],
  storeGrowth: [
    { month: "1월", actual: 1203, forecast: null },
    { month: "2월", actual: 1215, forecast: null },
    { month: "3월", actual: null, forecast: 1228 },
    { month: "4월", actual: null, forecast: 1242 },
    { month: "5월", actual: null, forecast: 1258 },
  ],
}

// 6-month forecast data
const sixMonthForecast = {
  revenue: [
    { month: "1월", actual: 7.9, forecast: null, target: 8.4 },
    { month: "2월", actual: 8.1, forecast: null, target: 8.7 },
    { month: "3월", actual: null, forecast: 8.3, target: 9.2 },
    { month: "4월", actual: null, forecast: 8.5, target: 9.5 },
    { month: "5월", actual: null, forecast: 8.8, target: 9.9 },
    { month: "6월", actual: null, forecast: 9.1, target: 10.3 },
    { month: "7월", actual: null, forecast: 9.3, target: 10.6 },
    { month: "8월", actual: null, forecast: 9.6, target: 11.0 },
  ],
}

// Strategic actions
const strategicActions = {
  threeMonth: [
    {
      id: 1,
      priority: "critical",
      category: "매장 운영",
      title: "서울 강남/서초 지역 설비 확장",
      description: "현재 가동률 94% 초과로 수요 대응 한계. 피크 시간대 주문 거절률 12% 발생 중",
      impact: "월 매출 +₩180M 예상",
      deadline: "3월 말",
      progress: 35,
      metrics: [
        { label: "현재 가동률", value: "94.2%", status: "warning" },
        { label: "목표 가동률", value: "85%", status: "neutral" },
        { label: "필요 설비 투자", value: "₩450M", status: "neutral" },
      ],
      nextSteps: [
        "강남점 세탁기 3대 추가 발주 (2월 완료)",
        "서초점 건조기 2대 설치 공간 확보",
        "야간 가동 인력 채용 (5명)",
      ],
    },
    {
      id: 2,
      priority: "high",
      category: "고객 확보",
      title: "부산 지역 SSSG 회복 캠페인",
      description: "부산 지역 SSSG -1.2%로 전국 유일 마이너스. 경쟁사 공격적 프로모션 대응 필요",
      impact: "SSSG +2.5%p 회복 목표",
      deadline: "4월 중순",
      progress: 15,
      metrics: [
        { label: "현재 SSSG", value: "-1.2%", status: "negative" },
        { label: "목표 SSSG", value: "+1.3%", status: "positive" },
        { label: "캠페인 예산", value: "₩85M", status: "neutral" },
      ],
      nextSteps: [
        "부산 지역 한정 20% 할인 프로모션 (3월)",
        "경쟁사 대비 서비스 차별화 포인트 홍보",
        "지역 인플루언서 협업 마케팅",
      ],
    },
    {
      id: 3,
      priority: "medium",
      category: "신규 출점",
      title: "경기 남부 신규 가맹점 5개 오픈",
      description: "수원/용인 지역 수요 급증 대응. 상권 분석 완료된 5개 후보지 계약 진행",
      impact: "월 매출 +₩120M 예상",
      deadline: "5월 초",
      progress: 60,
      metrics: [
        { label: "계약 완료", value: "3/5", status: "positive" },
        { label: "인테리어 진행", value: "1/5", status: "neutral" },
        { label: "오픈 완료", value: "0/5", status: "neutral" },
      ],
      nextSteps: [
        "남은 2개 점포 계약 마무리 (2월)",
        "인테리어 업체 선정 및 착공",
        "가맹점주 교육 프로그램 운영",
      ],
    },
  ],
  sixMonth: [
    {
      id: 4,
      priority: "critical",
      category: "디지털 전환",
      title: "스마트 설비 모니터링 시스템 도입",
      description: "IoT 기반 설비 상태 실시간 모니터링으로 고장 예방 및 에너지 효율 개선",
      impact: "운영비 -8%, 다운타임 -45%",
      deadline: "8월 말",
      progress: 20,
      metrics: [
        { label: "파일럿 매장", value: "10개", status: "positive" },
        { label: "예상 ROI", value: "280%", status: "positive" },
        { label: "총 투자비", value: "₩1.2B", status: "neutral" },
      ],
      nextSteps: [
        "파일럿 매장 10개 선정 및 설치 (3월)",
        "데이터 수집 및 분석 모델 개발 (4-5월)",
        "전국 매장 확대 배포 계획 수립 (6월)",
      ],
    },
    {
      id: 5,
      priority: "high",
      category: "서비스 확장",
      title: "프리미엄 의류케어 서비스 전국 확대",
      description: "서울 시범 운영 성공. 객단가 35% 상승 효과. 전국 주요 거점으로 확대",
      impact: "객단가 +₩6,500 예상",
      deadline: "7월 말",
      progress: 40,
      metrics: [
        { label: "시범 매장 성과", value: "+35% 객단가", status: "positive" },
        { label: "확대 목표 매장", value: "150개", status: "neutral" },
        { label: "교육 필요 인원", value: "300명", status: "neutral" },
      ],
      nextSteps: [
        "프리미엄 서비스 매뉴얼 완성 (3월)",
        "권역별 교육 센터 운영 (4-5월)",
        "1차 100개 매장 오픈 (6월)",
      ],
    },
    {
      id: 6,
      priority: "high",
      category: "인력 관리",
      title: "가맹점주 역량 강화 프로그램",
      description: "부진 매장 50개 집중 컨설팅으로 폐점률 감소 및 매출 향상",
      impact: "폐점률 1.8%→1.2% 감소",
      deadline: "8월 말",
      progress: 25,
      metrics: [
        { label: "대상 매장", value: "50개", status: "warning" },
        { label: "컨설팅 완료", value: "12개", status: "neutral" },
        { label: "평균 매출 개선", value: "+18%", status: "positive" },
      ],
      nextSteps: [
        "부진 매장 심층 분석 완료 (2월)",
        "1:1 컨설팅 프로그램 운영 (3-6월)",
        "성과 모니터링 및 추가 지원 (7-8월)",
      ],
    },
  ],
}

// Regional opportunity analysis
const regionalOpportunities = [
  {
    region: "서울 강남권",
    opportunity: "프리미엄 서비스 확대",
    potential: "₩420M/년",
    urgency: "high",
    detail: "고소득층 밀집 지역, 프리미엄 수요 높음",
  },
  {
    region: "경기 남부",
    opportunity: "신규 출점 확대",
    potential: "₩380M/년",
    urgency: "high",
    detail: "인구 유입 지속, 경쟁 공백 지역",
  },
  {
    region: "부산 해운대",
    opportunity: "서비스 차별화",
    potential: "₩150M/년",
    urgency: "medium",
    detail: "경쟁 심화, 브랜드 재포지셔닝 필요",
  },
  {
    region: "대전/세종",
    opportunity: "시장 선점",
    potential: "₩220M/년",
    urgency: "medium",
    detail: "세종시 인구 증가, 조기 진입 유리",
  },
]

// Risk factors
const riskFactors = [
  {
    risk: "에너지 비용 상승",
    probability: "높음",
    impact: "마진 -2.5%p",
    mitigation: "에너지 효율 설비 교체, 야간 가동 확대",
    timeline: "지속적",
  },
  {
    risk: "인건비 상승",
    probability: "높음",
    impact: "운영비 +8%",
    mitigation: "자동화 설비 투자, 업무 효율화",
    timeline: "연간",
  },
  {
    risk: "경쟁사 확장",
    probability: "중간",
    impact: "SSSG -1.5%p",
    mitigation: "서비스 차별화, 고객 로열티 강화",
    timeline: "6개월 내",
  },
  {
    risk: "가맹점 이탈",
    probability: "낮음",
    impact: "매출 -3%",
    mitigation: "수익성 개선 지원, 소통 강화",
    timeline: "지속적",
  },
]

// Scenario comparison
const scenarioData = [
  { month: "3월", base: 8.3, optimistic: 8.6, pessimistic: 7.9 },
  { month: "4월", base: 8.5, optimistic: 9.0, pessimistic: 8.0 },
  { month: "5월", base: 8.8, optimistic: 9.4, pessimistic: 8.2 },
  { month: "6월", base: 9.1, optimistic: 9.8, pessimistic: 8.4 },
  { month: "7월", base: 9.3, optimistic: 10.2, pessimistic: 8.5 },
  { month: "8월", base: 9.6, optimistic: 10.5, pessimistic: 8.7 },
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
  const router = useRouter()

  const handleNavigateToSimulation = () => {
    // Navigate to simulation page with action context
    router.push(`/simulation/f2f?action=${action.id}&category=${encodeURIComponent(action.category)}`)
  }

  return (
    <Card className="bg-card border-border hover:border-cyan-500/30 transition-colors group">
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

        {/* Simulation Link Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={handleNavigateToSimulation}
          className="w-full mt-2 bg-transparent border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/50 group-hover:border-cyan-500/50"
        >
          <BarChart3 className="w-4 h-4 mr-2" />
          시뮬레이션에서 분석하기
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  )
}

export default function F2FInsightsPage() {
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
        title="F2F Strategic Insights"
        subtitle="대면 가맹 전략 인사이트 - 3개월/6개월 액션 플랜"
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
                  <span className="text-xs text-muted-foreground">마지막 업데이트: 오늘 09:32</span>
                </div>
                
                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  <div className="bg-gradient-to-br from-cyan-500/10 to-transparent rounded-lg p-3 border border-cyan-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <DollarSign className="w-4 h-4 text-cyan-400" />
                      <span className="text-xs text-muted-foreground">주간 매출</span>
                    </div>
                    <div className="text-lg font-bold">₩2.1B</div>
                    <div className="flex items-center gap-1 text-xs text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      전주 대비 +4.2%
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-green-500/10 to-transparent rounded-lg p-3 border border-green-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <Store className="w-4 h-4 text-green-400" />
                      <span className="text-xs text-muted-foreground">가맹점 현황</span>
                    </div>
                    <div className="text-lg font-bold">1,218개</div>
                    <div className="flex items-center gap-1 text-xs text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      신규 3개 오픈
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-amber-500/10 to-transparent rounded-lg p-3 border border-amber-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <Activity className="w-4 h-4 text-amber-400" />
                      <span className="text-xs text-muted-foreground">평균 가동률</span>
                    </div>
                    <div className="text-lg font-bold">87.3%</div>
                    <div className="flex items-center gap-1 text-xs text-amber-400">
                      <AlertTriangle className="w-3 h-3" />
                      강남권 94% 초과
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/10 to-transparent rounded-lg p-3 border border-purple-500/20">
                    <div className="flex items-center gap-2 mb-1">
                      <Percent className="w-4 h-4 text-purple-400" />
                      <span className="text-xs text-muted-foreground">SSSG</span>
                    </div>
                    <div className="text-lg font-bold">+2.8%</div>
                    <div className="flex items-center gap-1 text-xs text-red-400">
                      <TrendingDown className="w-3 h-3" />
                      부산 -1.2% 주의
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
                          <p className="text-sm font-medium">수원 영통점 오픈 성공</p>
                          <p className="text-xs text-muted-foreground">오픈 3일차 일매출 ₩4.2M 달성, 목표 대비 112%</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">프리미엄 서비스 확대 순조</p>
                          <p className="text-xs text-muted-foreground">서울 12개 매장 추가 도입, 객단가 +32% 효과</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">강남점 설비 과부하 지속</p>
                          <p className="text-xs text-muted-foreground">피크 시간대 대기 30분 초과, 설비 추가 발주 필요</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-medium">부산 해운대점 매출 하락</p>
                          <p className="text-xs text-muted-foreground">경쟁사 프로모션 영향, 긴급 대응 캠페인 검토 중</p>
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
                      <li className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-400" /> 수원 영통점 오픈</li>
                      <li className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-green-400" /> 에너지 효율 설비 3대 교체</li>
                    </ul>
                  </div>
                  <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-cyan-400">진행 중 액션</span>
                      <Badge className="bg-cyan-500/20 text-cyan-400 text-xs">4건</Badge>
                    </div>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      <li className="flex items-center gap-1"><Clock className="w-3 h-3 text-cyan-400" /> 강남점 설비 발주 (70%)</li>
                      <li className="flex items-center gap-1"><Clock className="w-3 h-3 text-cyan-400" /> 부산 캠페인 기획 (45%)</li>
                    </ul>
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-amber-400">신규 액션</span>
                      <Badge className="bg-amber-500/20 text-amber-400 text-xs">1건</Badge>
                    </div>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      <li className="flex items-center gap-1"><Zap className="w-3 h-3 text-amber-400" /> 해운대점 긴급 프로모션</li>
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

        {/* Weekly History Timeline - Collapsible */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <button
              onClick={() => setIsTimelineExpanded(!isTimelineExpanded)}
              className="w-full flex items-center justify-between hover:opacity-80 transition-opacity"
            >
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4 text-cyan-400" />
                누적 주간 기록 (최근 5주)
                <Badge variant="outline" className="bg-secondary/50 text-muted-foreground text-xs ml-2">
                  {weeklyHistory.length}건
                </Badge>
              </CardTitle>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-xs">{isTimelineExpanded ? "접기" : "펼치기"}</span>
                {isTimelineExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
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
                          ? "bg-cyan-400 border-cyan-400"
                          : "bg-background border-muted-foreground"
                      }`} />
                      
                      <div className={`p-3 rounded-lg border transition-colors ${
                        selectedWeek === week.weekId
                          ? "bg-cyan-500/10 border-cyan-500/30"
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
                            <Target className="w-3 h-3 text-cyan-400" />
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
            <Lightbulb className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-semibold">경영 의사결정 지원</h2>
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
                      향후 3개월간 <span className="text-cyan-400 font-medium">서울 강남권 설비 확장</span>과 
                      <span className="text-amber-400 font-medium"> 부산 지역 SSSG 회복</span>이 최우선 과제입니다. 
                      현재 추세가 유지될 경우 <span className="text-green-400 font-medium">5월 매출 ₩8.8B</span> 달성이 가능하며, 
                      적극적 투자 시 ₩9.4B까지 상향 가능합니다.
                    </>
                  ) : (
                    <>
                      향후 6개월간 <span className="text-cyan-400 font-medium">디지털 전환 가속화</span>와 
                      <span className="text-amber-400 font-medium"> 프리미엄 서비스 전국 확대</span>가 핵심 전략입니다. 
                      목표 달성 시 <span className="text-green-400 font-medium">8월 매출 ₩9.6B</span>, 
                      낙관적 시나리오에서 ₩10.5B 달성이 가능합니다.
                    </>
                  )}
                </p>
              </div>
              <div className="space-y-2">
                <div className="text-xs text-muted-foreground">목표 매출 (기준안)</div>
                <div className="text-2xl font-bold text-cyan-400">
                  {timeframe === "3month" ? "₩8.8B" : "₩9.6B"}
                </div>
                <div className="text-xs text-green-400 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  전월 대비 +{timeframe === "3month" ? "8.6" : "18.5"}%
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
                      <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.4} />
                        <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={CHART_COLORS.purple} stopOpacity={0.4} />
                        <stop offset="95%" stopColor={CHART_COLORS.purple} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} domain={[7, 12]} tickFormatter={(v) => `₩${v}B`} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px" }}
                      formatter={(value: number) => [`₩${value}B`, ""]}
                    />
                    <Area type="monotone" dataKey="actual" stroke={CHART_COLORS.primary} strokeWidth={2} fill="url(#colorActual)" name="실적" />
                    <Area type="monotone" dataKey="forecast" stroke={CHART_COLORS.purple} strokeWidth={2} strokeDasharray="5 5" fill="url(#colorForecast)" name="예측" />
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
                  <div className="w-3 h-0.5 bg-purple-400 border-dashed" style={{ borderStyle: "dashed" }} />
                  <span className="text-muted-foreground">예측</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-0.5 bg-green-400" style={{ borderStyle: "dashed" }} />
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
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 11 }} domain={[7, 12]} tickFormatter={(v) => `₩${v}B`} />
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
            <Flag className="w-4 h-4 text-cyan-400" />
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

        {/* Regional Opportunities & Risk Factors */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Regional Opportunities */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                지역별 기회 분석
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {regionalOpportunities.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{item.region}</span>
                        <Badge 
                          variant="outline" 
                          className={item.urgency === "high" 
                            ? "bg-amber-500/10 text-amber-400 border-amber-500/30 text-[10px]" 
                            : "bg-blue-500/10 text-blue-400 border-blue-500/30 text-[10px]"
                          }
                        >
                          {item.urgency === "high" ? "높음" : "보통"}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.opportunity}</p>
                      <p className="text-xs text-muted-foreground mt-1">{item.detail}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-cyan-400">{item.potential}</div>
                      <div className="text-xs text-muted-foreground">잠재 매출</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Risk Factors */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                리스크 요인 및 대응
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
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
    </div>
  )
}
