"use client"

import { useState, useMemo } from "react"
import { PortalHeader } from "@/components/portal/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Play,
  RotateCcw,
  Lightbulb,
  Target,
  DollarSign,
  Building2,
  ChevronRight,
  ChevronDown,
  Zap,
  Store,
  Settings,
  BarChart3,
  ArrowRight,
  Info,
  Sparkles,
  Clock,
  Download,
  Save,
  Layers,
} from "lucide-react"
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
  ComposedChart,
} from "recharts"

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

// Strategic actions from F2F Insights (linked scenarios)
const insightScenarios = [
  {
    id: "capacity-expansion",
    source: "F2F Strategic Insights",
    title: "서울 강남/서초 설비 확장",
    description: "현재 가동률 94% 초과로 수요 대응 한계. 피크 시간대 주문 거절률 12% 발생",
    priority: "critical",
    baselineMetrics: {
      utilization: 94.2,
      rejectRate: 12,
      monthlyRevenue: 7.9,
      margin: 44.2,
    },
    parameters: [
      { key: "equipmentInvestment", label: "설비 투자", unit: "₩M", min: 0, max: 800, default: 450, step: 50 },
      { key: "additionalStaff", label: "야간 인력 추가", unit: "명", min: 0, max: 20, default: 5, step: 1 },
      { key: "operatingHours", label: "운영 시간 연장", unit: "시간", min: 0, max: 6, default: 2, step: 1 },
    ],
  },
  {
    id: "busan-recovery",
    source: "F2F Strategic Insights",
    title: "부산 지역 SSSG 회복 캠페인",
    description: "부산 지역 SSSG -1.2%로 전국 유일 마이너스. 경쟁사 대응 필요",
    priority: "high",
    baselineMetrics: {
      sssg: -1.2,
      marketShare: 23.5,
      monthlyRevenue: 0.82,
      customerChurn: 8.5,
    },
    parameters: [
      { key: "campaignBudget", label: "캠페인 예산", unit: "₩M", min: 0, max: 200, default: 85, step: 10 },
      { key: "discountRate", label: "할인율", unit: "%", min: 0, max: 30, default: 20, step: 5 },
      { key: "influencerCost", label: "인플루언서 마케팅", unit: "₩M", min: 0, max: 50, default: 15, step: 5 },
    ],
  },
  {
    id: "store-expansion",
    source: "F2F Strategic Insights",
    title: "경기 남부 신규 출점 5개",
    description: "수원/용인 지역 수요 급증 대응. 5개 후보지 계약 진행 중",
    priority: "high",
    baselineMetrics: {
      storeCount: 1215,
      avgRevenue: 6.5,
      breakeven: 8,
      regionShare: 18.2,
    },
    parameters: [
      { key: "newStores", label: "신규 출점 수", unit: "개", min: 1, max: 10, default: 5, step: 1 },
      { key: "storeInvestment", label: "점포당 투자비", unit: "₩M", min: 50, max: 200, default: 120, step: 10 },
      { key: "marketingPerStore", label: "점포별 마케팅", unit: "₩M", min: 5, max: 30, default: 15, step: 5 },
    ],
  },
  {
    id: "premium-service",
    source: "F2F Strategic Insights",
    title: "프리미엄 의류케어 전국 확대",
    description: "서울 시범 운영 성공 (객단가 +35%). 전국 주요 거점으로 확대",
    priority: "medium",
    baselineMetrics: {
      avgTicket: 18500,
      premiumRatio: 8.5,
      customerSatisfaction: 4.2,
      repeatRate: 72,
    },
    parameters: [
      { key: "targetStores", label: "확대 매장 수", unit: "개", min: 50, max: 300, default: 150, step: 25 },
      { key: "trainingCost", label: "교육 비용", unit: "₩M", min: 50, max: 300, default: 150, step: 25 },
      { key: "premiumMarkup", label: "프리미엄 가격 프리미엄", unit: "%", min: 20, max: 60, default: 35, step: 5 },
    ],
  },
]

// Delta calculation functions for each scenario
const calculateScenarioDeltas = (scenarioId: string, params: Record<string, number>) => {
  switch (scenarioId) {
    case "capacity-expansion": {
      const equipmentEffect = params.equipmentInvestment * 0.015 // 설비 투자 효과
      const staffEffect = params.additionalStaff * 1.2 // 인력 효과
      const hoursEffect = params.operatingHours * 2.5 // 운영시간 효과
      
      const utilizationDelta = -(equipmentEffect * 0.8 + staffEffect * 0.5 + hoursEffect * 0.3)
      const rejectRateDelta = -(equipmentEffect * 0.5 + staffEffect * 0.8 + hoursEffect * 0.4)
      const revenueDelta = (equipmentEffect + staffEffect + hoursEffect) * 0.012
      const marginDelta = revenueDelta * 5.5 - (params.equipmentInvestment * 0.008 + params.additionalStaff * 0.3)
      
      return {
        metrics: [
          { key: "utilization", label: "설비 가동률", baseline: 94.2, delta: utilizationDelta, unit: "%", isInverse: true },
          { key: "rejectRate", label: "주문 거절률", baseline: 12, delta: rejectRateDelta, unit: "%", isInverse: true },
          { key: "monthlyRevenue", label: "월 매출", baseline: 7.9, delta: revenueDelta, unit: "B", isInverse: false },
          { key: "margin", label: "영업 마진", baseline: 44.2, delta: marginDelta, unit: "%", isInverse: false },
        ],
        totalInvestment: params.equipmentInvestment + params.additionalStaff * 4,
        expectedROI: ((revenueDelta * 12 * 1000) / (params.equipmentInvestment + params.additionalStaff * 48)) * 100,
        breakeven: Math.ceil((params.equipmentInvestment + params.additionalStaff * 48) / (revenueDelta * 1000 * 0.44)),
        risks: [
          utilizationDelta > -5 ? { level: "warning", text: "설비 투자 효과 미미 - 추가 투자 검토 필요" } : null,
          params.additionalStaff > 10 ? { level: "info", text: "인력 확대로 인한 교육 비용 증가 예상" } : null,
          marginDelta < 0 ? { level: "critical", text: "마진 감소 예상 - 가격 조정 검토 필요" } : null,
        ].filter(Boolean),
      }
    }
    
    case "busan-recovery": {
      const campaignEffect = params.campaignBudget * 0.025
      const discountEffect = params.discountRate * 0.15 - params.discountRate * params.discountRate * 0.003
      const influencerEffect = params.influencerCost * 0.08
      
      const sssgDelta = campaignEffect + discountEffect + influencerEffect
      const marketShareDelta = (campaignEffect + influencerEffect) * 0.3
      const revenueDelta = (sssgDelta * 0.082 + marketShareDelta * 0.02)
      const churnDelta = -(campaignEffect * 0.5 + discountEffect * 0.3)
      
      return {
        metrics: [
          { key: "sssg", label: "SSSG", baseline: -1.2, delta: sssgDelta, unit: "%", isInverse: false },
          { key: "marketShare", label: "시장 점유율", baseline: 23.5, delta: marketShareDelta, unit: "%", isInverse: false },
          { key: "monthlyRevenue", label: "월 매출", baseline: 0.82, delta: revenueDelta, unit: "B", isInverse: false },
          { key: "customerChurn", label: "고객 이탈률", baseline: 8.5, delta: churnDelta, unit: "%", isInverse: true },
        ],
        totalInvestment: params.campaignBudget + params.influencerCost,
        expectedROI: ((revenueDelta * 12 * 1000) / (params.campaignBudget + params.influencerCost)) * 100,
        breakeven: Math.ceil((params.campaignBudget + params.influencerCost) / (revenueDelta * 1000 * 0.38)),
        risks: [
          params.discountRate > 20 ? { level: "warning", text: "과도한 할인으로 브랜드 가치 훼손 우려" } : null,
          sssgDelta < 2 ? { level: "info", text: "SSSG 회복 효과 제한적 - 추가 전략 필요" } : null,
          revenueDelta < 0.05 ? { level: "critical", text: "ROI 낮음 - 예산 재배분 검토" } : null,
        ].filter(Boolean),
      }
    }
    
    case "store-expansion": {
      const storeEffect = params.newStores * 6.5 // 점포당 월 매출
      const investmentEffect = params.storeInvestment * params.newStores
      const marketingEffect = params.marketingPerStore * params.newStores * 0.02
      
      const storeCountDelta = params.newStores
      const avgRevenueDelta = marketingEffect * 0.5
      const regionShareDelta = params.newStores * 0.8
      const breakevenDelta = params.storeInvestment > 150 ? 2 : 0
      
      const monthlyRevenueDelta = (storeEffect * (1 + marketingEffect)) / 1000
      
      return {
        metrics: [
          { key: "storeCount", label: "총 점포 수", baseline: 1215, delta: storeCountDelta, unit: "개", isInverse: false },
          { key: "avgRevenue", label: "점포당 월매출", baseline: 6.5, delta: avgRevenueDelta, unit: "M", isInverse: false },
          { key: "regionShare", label: "경기남부 점유율", baseline: 18.2, delta: regionShareDelta, unit: "%", isInverse: false },
          { key: "breakeven", label: "손익분기점", baseline: 8, delta: breakevenDelta, unit: "개월", isInverse: true },
        ],
        totalInvestment: investmentEffect + params.marketingPerStore * params.newStores,
        expectedROI: ((monthlyRevenueDelta * 12 * 1000 * 0.35) / investmentEffect) * 100,
        breakeven: Math.ceil(investmentEffect / (storeEffect * 0.35)),
        risks: [
          params.newStores > 7 ? { level: "warning", text: "동시 다점포 오픈으로 운영 리스크 증가" } : null,
          params.storeInvestment < 100 ? { level: "info", text: "투자비 절감 시 매장 품질 저하 우려" } : null,
          params.marketingPerStore < 10 ? { level: "warning", text: "마케팅 부족으로 초기 인지도 확보 어려움" } : null,
        ].filter(Boolean),
      }
    }
    
    case "premium-service": {
      const storeEffect = params.targetStores * 0.12
      const trainingEffect = params.trainingCost * 0.008
      const markupEffect = params.premiumMarkup * 0.4
      
      const avgTicketDelta = params.premiumMarkup * 185
      const premiumRatioDelta = storeEffect + trainingEffect * 10
      const satisfactionDelta = trainingEffect * 2 - (params.premiumMarkup > 40 ? 0.3 : 0)
      const repeatRateDelta = satisfactionDelta * 3 + premiumRatioDelta * 0.5
      
      const revenueDelta = (avgTicketDelta * premiumRatioDelta / 100 * 1.2) / 10000
      
      return {
        metrics: [
          { key: "avgTicket", label: "평균 객단가", baseline: 18500, delta: avgTicketDelta, unit: "원", isInverse: false },
          { key: "premiumRatio", label: "프리미엄 이용률", baseline: 8.5, delta: premiumRatioDelta, unit: "%", isInverse: false },
          { key: "customerSatisfaction", label: "고객 만족도", baseline: 4.2, delta: satisfactionDelta, unit: "점", isInverse: false },
          { key: "repeatRate", label: "재이용률", baseline: 72, delta: repeatRateDelta, unit: "%", isInverse: false },
        ],
        totalInvestment: params.trainingCost + params.targetStores * 2,
        expectedROI: ((revenueDelta * 12 * 1000) / (params.trainingCost + params.targetStores * 2)) * 100,
        breakeven: Math.ceil((params.trainingCost + params.targetStores * 2) / (revenueDelta * 1000 * 0.48)),
        risks: [
          params.premiumMarkup > 45 ? { level: "warning", text: "가격 프리미엄이 높아 수요 감소 우려" } : null,
          params.targetStores > 200 && params.trainingCost < 200 ? { level: "critical", text: "교육 투자 부족으로 서비스 품질 저하 우려" } : null,
          satisfactionDelta < 0 ? { level: "warning", text: "고객 만족도 하락 예상 - 가격 조정 필요" } : null,
        ].filter(Boolean),
      }
    }
    
    default:
      return { metrics: [], totalInvestment: 0, expectedROI: 0, breakeven: 0, risks: [] }
  }
}

// Monthly projection generator
const generateProjection = (scenarioId: string, params: Record<string, number>, months: number = 12) => {
  const deltas = calculateScenarioDeltas(scenarioId, params)
  const baseRevenue = scenarioId === "capacity-expansion" ? 7.9 : 
                       scenarioId === "busan-recovery" ? 0.82 :
                       scenarioId === "store-expansion" ? 6.5 * params.newStores / 1000 : 
                       0.18
  
  const revenueDelta = deltas.metrics.find(m => m.key.includes("Revenue"))?.delta || 0
  
  return Array.from({ length: months }, (_, i) => {
    const month = i + 1
    const rampUp = Math.min(1, month / 4) // 4개월에 걸쳐 점진적 효과
    const seasonality = 1 + Math.sin((month - 3) * Math.PI / 6) * 0.08
    
    return {
      month: `${month}월`,
      baseline: baseRevenue * seasonality,
      projected: (baseRevenue + revenueDelta * rampUp) * seasonality,
      delta: revenueDelta * rampUp * seasonality,
      cumulative: revenueDelta * rampUp * month * 0.8,
    }
  })
}

function PriorityBadge({ priority }: { priority: string }) {
  const config = {
    critical: { label: "긴급", className: "bg-red-500/20 text-red-400 border-red-500/30" },
    high: { label: "높음", className: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
    medium: { label: "보통", className: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  }
  const { label, className } = config[priority as keyof typeof config] || config.medium
  return <Badge variant="outline" className={className}>{label}</Badge>
}

function DeltaIndicator({ value, isInverse = false }: { value: number, isInverse?: boolean }) {
  const isPositive = isInverse ? value < 0 : value > 0
  const Icon = isPositive ? TrendingUp : TrendingDown
  return (
    <span className={cn("flex items-center gap-1 text-xs font-medium", 
      isPositive ? "text-green-400" : "text-red-400"
    )}>
      <Icon className="w-3 h-3" />
      {value > 0 ? "+" : ""}{value.toFixed(2)}
    </span>
  )
}

export default function F2FSimulationPage() {
  const [selectedScenario, setSelectedScenario] = useState(insightScenarios[0])
  const [params, setParams] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {}
    insightScenarios[0].parameters.forEach(p => { initial[p.key] = p.default })
    return initial
  })
  const [isRunning, setIsRunning] = useState(false)
  const [showComparison, setShowComparison] = useState(false)
  const [savedScenarios, setSavedScenarios] = useState<Array<{ name: string, params: Record<string, number>, results: ReturnType<typeof calculateScenarioDeltas> }>>([])

  const handleScenarioChange = (scenarioId: string) => {
    const scenario = insightScenarios.find(s => s.id === scenarioId)!
    setSelectedScenario(scenario)
    const newParams: Record<string, number> = {}
    scenario.parameters.forEach(p => { newParams[p.key] = p.default })
    setParams(newParams)
  }

  const handleParamChange = (key: string, value: number[]) => {
    setParams(prev => ({ ...prev, [key]: value[0] }))
  }

  const handleReset = () => {
    const newParams: Record<string, number> = {}
    selectedScenario.parameters.forEach(p => { newParams[p.key] = p.default })
    setParams(newParams)
  }

  const handleRunSimulation = () => {
    setIsRunning(true)
    setTimeout(() => setIsRunning(false), 1500)
  }

  const handleSaveScenario = () => {
    const name = `시나리오 ${savedScenarios.length + 1}`
    setSavedScenarios(prev => [...prev, { name, params: { ...params }, results }])
  }

  const results = useMemo(() => calculateScenarioDeltas(selectedScenario.id, params), [selectedScenario.id, params])
  const projectionData = useMemo(() => generateProjection(selectedScenario.id, params), [selectedScenario.id, params])

  // Waterfall chart data for delta breakdown
  const waterfallData = useMemo(() => {
    const data: Array<{ name: string, value: number, fill: string, isTotal?: boolean }> = [
      { name: "기준선", value: selectedScenario.baselineMetrics.monthlyRevenue || 7.9, fill: CHART_COLORS.secondary },
    ]
    
    selectedScenario.parameters.forEach((param, idx) => {
      const paramDelta = results.metrics[0]?.delta * (params[param.key] / (selectedScenario.parameters[idx].default || 1)) * 0.3
      data.push({
        name: param.label,
        value: Math.abs(paramDelta),
        fill: paramDelta >= 0 ? CHART_COLORS.positive : CHART_COLORS.negative,
      })
    })
    
    const total = data.reduce((sum, d, idx) => idx === 0 ? d.value : sum + (d.fill === CHART_COLORS.positive ? d.value : -d.value), 0)
    data.push({ name: "예상 결과", value: total, fill: CHART_COLORS.primary, isTotal: true })
    
    return data
  }, [selectedScenario, params, results])

  return (
    <div className="min-h-screen">
      <PortalHeader 
        title="F2F Simulation Lab" 
        subtitle="Strategic Insights 기반 가상 시뮬레이션 환경"
      />

      <div className="p-6 space-y-6">
        {/* Scenario Selector */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10">
                  <Lightbulb className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <CardTitle className="text-base">Strategic Insights 연계 시나리오</CardTitle>
                  <CardDescription>F2F 인사이트에서 도출된 액션 플랜을 시뮬레이션합니다</CardDescription>
                </div>
              </div>
              <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30">
                {insightScenarios.length}개 시나리오
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {insightScenarios.map((scenario) => (
                <button
                  key={scenario.id}
                  onClick={() => handleScenarioChange(scenario.id)}
                  className={cn(
                    "p-4 rounded-lg border text-left transition-all",
                    selectedScenario.id === scenario.id
                      ? "border-cyan-500 bg-cyan-500/10"
                      : "border-border bg-secondary/30 hover:border-cyan-500/50"
                  )}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <PriorityBadge priority={scenario.priority} />
                  </div>
                  <h3 className="text-sm font-medium mb-1 line-clamp-1">{scenario.title}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">{scenario.description}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Parameters Panel */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-cyan-400" />
                  <CardTitle className="text-sm">시뮬레이션 파라미터</CardTitle>
                </div>
                <Button variant="ghost" size="sm" onClick={handleReset} className="h-7 text-xs">
                  <RotateCcw className="w-3 h-3 mr-1" />
                  초기화
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {selectedScenario.parameters.map((param) => (
                <div key={param.key} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs text-muted-foreground">{param.label}</Label>
                    <span className="text-sm font-mono font-medium">
                      {param.unit === "₩M" ? `₩${params[param.key]}M` : `${params[param.key]}${param.unit}`}
                    </span>
                  </div>
                  <Slider
                    value={[params[param.key]]}
                    onValueChange={(v) => handleParamChange(param.key, v)}
                    min={param.min}
                    max={param.max}
                    step={param.step}
                    className="cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-muted-foreground">
                    <span>{param.min}{param.unit}</span>
                    <span className="text-cyan-400">기본: {param.default}{param.unit}</span>
                    <span>{param.max}{param.unit}</span>
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-border space-y-3">
                <Button 
                  onClick={handleRunSimulation} 
                  className="w-full bg-cyan-600 hover:bg-cyan-700"
                  disabled={isRunning}
                >
                  {isRunning ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                      시뮬레이션 실행 중...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      시뮬레이션 실행
                    </>
                  )}
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent" onClick={handleSaveScenario}>
                    <Save className="w-3 h-3 mr-1" />
                    저장
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Download className="w-3 h-3 mr-1" />
                    내보내기
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delta Summary */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-cyan-400" />
                    <CardTitle className="text-sm">Factor별 Delta 분석</CardTitle>
                  </div>
                  <Badge variant="outline" className="bg-secondary/50">
                    총 투자: ₩{results.totalInvestment.toFixed(0)}M
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {results.metrics.map((metric) => (
                    <div key={metric.key} className="bg-secondary/30 rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">{metric.label}</div>
                      <div className="flex items-baseline justify-between">
                        <span className="text-lg font-semibold font-mono">
                          {(metric.baseline + metric.delta).toFixed(1)}{metric.unit}
                        </span>
                        <DeltaIndicator value={metric.delta} isInverse={metric.isInverse} />
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-1">
                        기준: {metric.baseline}{metric.unit}
                      </div>
                    </div>
                  ))}
                </div>

                {/* ROI & Breakeven */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-secondary/20 rounded-lg">
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">예상 ROI</div>
                    <div className={cn("text-xl font-bold", results.expectedROI > 100 ? "text-green-400" : results.expectedROI > 50 ? "text-amber-400" : "text-red-400")}>
                      {results.expectedROI.toFixed(0)}%
                    </div>
                  </div>
                  <div className="text-center border-x border-border">
                    <div className="text-xs text-muted-foreground mb-1">손익분기점</div>
                    <div className="text-xl font-bold">{results.breakeven}개월</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">연간 효과</div>
                    <div className="text-xl font-bold text-cyan-400">
                      ₩{((results.metrics.find(m => m.key.includes("Revenue"))?.delta || 0) * 12 * 1000).toFixed(0)}M
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Projection Chart */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                  <CardTitle className="text-sm">12개월 매출 전망</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={projectionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                      <XAxis dataKey="month" tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                      <YAxis tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                      <Tooltip
                        contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: 8 }}
                        labelStyle={{ color: "#fff" }}
                      />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="baseline"
                        name="기준선"
                        fill={CHART_COLORS.secondary}
                        fillOpacity={0.2}
                        stroke={CHART_COLORS.secondary}
                        strokeDasharray="5 5"
                      />
                      <Area
                        type="monotone"
                        dataKey="projected"
                        name="예상 매출"
                        fill={CHART_COLORS.primary}
                        fillOpacity={0.3}
                        stroke={CHART_COLORS.primary}
                        strokeWidth={2}
                      />
                      <Bar dataKey="delta" name="Delta" fill={CHART_COLORS.positive} opacity={0.6} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Risk Alerts */}
            {results.risks.length > 0 && (
              <Card className="bg-card border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <CardTitle className="text-sm">리스크 알림</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {results.risks.map((risk: any, idx) => (
                      <div
                        key={idx}
                        className={cn(
                          "flex items-start gap-3 p-3 rounded-lg",
                          risk.level === "critical" ? "bg-red-500/10 border border-red-500/30" :
                          risk.level === "warning" ? "bg-amber-500/10 border border-amber-500/30" :
                          "bg-blue-500/10 border border-blue-500/30"
                        )}
                      >
                        <AlertTriangle className={cn(
                          "w-4 h-4 mt-0.5 shrink-0",
                          risk.level === "critical" ? "text-red-400" :
                          risk.level === "warning" ? "text-amber-400" : "text-blue-400"
                        )} />
                        <p className="text-sm">{risk.text}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Saved Scenarios Comparison */}
        {savedScenarios.length > 0 && (
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <CardTitle className="text-sm">저장된 시나리오 비교</CardTitle>
                </div>
                <Button variant="outline" size="sm" className="bg-transparent" onClick={() => setShowComparison(!showComparison)}>
                  {showComparison ? "접기" : "펼치기"}
                  <ChevronDown className={cn("w-4 h-4 ml-1 transition-transform", showComparison && "rotate-180")} />
                </Button>
              </div>
            </CardHeader>
            {showComparison && (
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-2 text-muted-foreground font-medium">시나리오</th>
                        <th className="text-right p-2 text-muted-foreground font-medium">총 투자</th>
                        <th className="text-right p-2 text-muted-foreground font-medium">예상 ROI</th>
                        <th className="text-right p-2 text-muted-foreground font-medium">손익분기</th>
                        <th className="text-right p-2 text-muted-foreground font-medium">연간 효과</th>
                      </tr>
                    </thead>
                    <tbody>
                      {savedScenarios.map((s, idx) => (
                        <tr key={idx} className="border-b border-border/50 hover:bg-secondary/20">
                          <td className="p-2 font-medium">{s.name}</td>
                          <td className="p-2 text-right font-mono">₩{s.results.totalInvestment.toFixed(0)}M</td>
                          <td className={cn("p-2 text-right font-mono", s.results.expectedROI > 100 ? "text-green-400" : "text-amber-400")}>
                            {s.results.expectedROI.toFixed(0)}%
                          </td>
                          <td className="p-2 text-right font-mono">{s.results.breakeven}개월</td>
                          <td className="p-2 text-right font-mono text-cyan-400">
                            ₩{((s.results.metrics.find(m => m.key.includes("Revenue"))?.delta || 0) * 12 * 1000).toFixed(0)}M
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            )}
          </Card>
        )}
      </div>
    </div>
  )
}
