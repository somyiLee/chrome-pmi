"use client"

import { useState, useMemo } from "react"
import { PortalHeader } from "@/components/portal/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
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
  ChevronRight,
  Zap,
  Settings,
  BarChart3,
  Info,
  Sparkles,
  Clock,
  Download,
  Save,
  Layers,
  Users,
  Smartphone,
  RefreshCw,
  UserPlus,
  Bell,
  ShoppingCart,
  MapPin,
  Cpu,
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

// Strategic actions from O2O Insights (linked scenarios)
const insightScenarios = [
  {
    id: "user-acquisition",
    source: "O2O Strategic Insights",
    title: "신규 사용자 획득 캠페인 강화",
    description: "MAU 성장률 15%에서 25%로 상향. 디지털 광고 및 리퍼럴 프로그램 확대",
    priority: "critical",
    icon: UserPlus,
    baselineMetrics: {
      mau: 185,
      cac: 8500,
      monthlyRevenue: 3.2,
      newUsers: 28,
    },
    parameters: [
      { key: "adBudget", label: "광고 예산", unit: "₩M", min: 50, max: 500, default: 200, step: 25 },
      { key: "referralReward", label: "리퍼럴 리워드", unit: "₩K", min: 3, max: 15, default: 8, step: 1 },
      { key: "influencerBudget", label: "인플루언서 마케팅", unit: "₩M", min: 0, max: 100, default: 30, step: 10 },
      { key: "asoInvestment", label: "ASO 최적화 투자", unit: "₩M", min: 5, max: 50, default: 15, step: 5 },
    ],
  },
  {
    id: "retention-improvement",
    source: "O2O Strategic Insights",
    title: "Week 4 리텐션 60% 달성",
    description: "현재 Week 4 리텐션 49%로 목표 60% 대비 11%p 부족. 온보딩 및 재방문 유도 개선",
    priority: "critical",
    icon: RefreshCw,
    baselineMetrics: {
      w4Retention: 49,
      ltv: 42000,
      churnRate: 15.2,
      engagementScore: 6.8,
    },
    parameters: [
      { key: "onboardingRevamp", label: "온보딩 개선 투자", unit: "₩M", min: 20, max: 150, default: 60, step: 10 },
      { key: "pushOptimization", label: "푸시 알림 최적화", unit: "₩M", min: 10, max: 80, default: 30, step: 10 },
      { key: "loyaltyProgram", label: "로열티 프로그램", unit: "₩M", min: 30, max: 200, default: 80, step: 10 },
      { key: "reengagementCoupon", label: "재참여 쿠폰 예산", unit: "₩M", min: 20, max: 150, default: 50, step: 10 },
    ],
  },
  {
    id: "conversion-optimization",
    source: "O2O Strategic Insights",
    title: "앱 내 전환율 최적화",
    description: "Browse→Cart 전환율 45%에서 55%로 개선. 서비스 추천 알고리즘 및 UI/UX 개선",
    priority: "high",
    icon: ShoppingCart,
    baselineMetrics: {
      browseToCart: 45,
      cartToOrder: 62,
      avgOrderValue: 28500,
      orderFrequency: 2.3,
    },
    parameters: [
      { key: "uxRedesign", label: "UX 리디자인 투자", unit: "₩M", min: 50, max: 300, default: 120, step: 25 },
      { key: "aiRecommendation", label: "AI 추천 시스템", unit: "₩M", min: 80, max: 400, default: 180, step: 20 },
      { key: "checkoutSimplify", label: "결제 간소화", unit: "₩M", min: 30, max: 150, default: 60, step: 15 },
      { key: "abandonmentCoupon", label: "이탈 방지 쿠폰", unit: "₩M", min: 20, max: 100, default: 40, step: 10 },
    ],
  },
  {
    id: "subscription-expansion",
    source: "O2O Strategic Insights",
    title: "정기 구독 서비스 본격 확대",
    description: "현재 구독 비율 12%에서 30%로 확대. 안정적 반복 매출 확보 및 고객 락인",
    priority: "high",
    icon: Bell,
    baselineMetrics: {
      subscriptionRate: 12,
      mrr: 1.5,
      subscriptionArpu: 38500,
      churnRate: 5.2,
    },
    parameters: [
      { key: "planDevelopment", label: "플랜 개발 투자", unit: "₩M", min: 50, max: 200, default: 100, step: 25 },
      { key: "launchCampaign", label: "런칭 캠페인", unit: "₩M", min: 50, max: 300, default: 150, step: 25 },
      { key: "annualDiscount", label: "연간 구독 할인율", unit: "%", min: 10, max: 30, default: 20, step: 5 },
      { key: "exclusiveBenefits", label: "구독자 혜택 투자", unit: "₩M", min: 30, max: 150, default: 60, step: 15 },
    ],
  },
  {
    id: "regional-expansion",
    source: "O2O Strategic Insights",
    title: "수도권 외 지역 서비스 확대",
    description: "부산, 대구, 대전으로 서비스 확장. 신규 시장 선점",
    priority: "high",
    icon: MapPin,
    baselineMetrics: {
      coveredCities: 2,
      partnerStores: 245,
      regionalMau: 0,
      marketPotential: 2.1,
    },
    parameters: [
      { key: "expansionCities", label: "확장 도시 수", unit: "개", min: 1, max: 5, default: 3, step: 1 },
      { key: "partnerAcquisition", label: "파트너 확보 비용", unit: "₩M", min: 100, max: 500, default: 250, step: 50 },
      { key: "localMarketing", label: "지역 마케팅", unit: "₩M", min: 50, max: 300, default: 120, step: 30 },
      { key: "operationSetup", label: "운영 인프라 구축", unit: "₩M", min: 80, max: 400, default: 180, step: 40 },
    ],
  },
  {
    id: "ai-optimization",
    source: "O2O Strategic Insights",
    title: "AI 기반 수요 예측 및 운영 최적화",
    description: "머신러닝 기반 수요 예측으로 픽업/배송 최적화 및 운영 효율 향상",
    priority: "medium",
    icon: Cpu,
    baselineMetrics: {
      predictionAccuracy: 78,
      deliveryEfficiency: 72,
      csResponseTime: 8.5,
      operationCost: 2.8,
    },
    parameters: [
      { key: "mlInvestment", label: "ML 모델 개발", unit: "₩M", min: 100, max: 600, default: 280, step: 40 },
      { key: "dataInfra", label: "데이터 인프라", unit: "₩M", min: 80, max: 400, default: 150, step: 30 },
      { key: "chatbotDev", label: "AI 챗봇 개발", unit: "₩M", min: 50, max: 250, default: 100, step: 25 },
      { key: "pilotRegions", label: "파일럿 지역 수", unit: "개", min: 1, max: 6, default: 3, step: 1 },
    ],
  },
]

// Delta calculation functions for each scenario
const calculateScenarioDeltas = (scenarioId: string, params: Record<string, number>) => {
  switch (scenarioId) {
    case "user-acquisition": {
      const adEffect = params.adBudget * 0.18 // 광고 효과
      const referralEffect = params.referralReward * 2.5 // 리퍼럴 효과
      const influencerEffect = params.influencerBudget * 0.35 // 인플루언서 효과
      const asoEffect = params.asoInvestment * 0.8 // ASO 효과
      
      const mauDelta = (adEffect + referralEffect + influencerEffect + asoEffect) * 0.15
      const cacDelta = params.adBudget > 300 ? 500 : (params.adBudget > 200 ? 200 : -300)
      const revenueDelta = mauDelta * 0.017
      const newUsersDelta = (adEffect + referralEffect + influencerEffect) * 0.12
      
      return {
        metrics: [
          { key: "mau", label: "MAU", baseline: 185, delta: mauDelta, unit: "K", isInverse: false },
          { key: "cac", label: "CAC", baseline: 8500, delta: cacDelta, unit: "원", isInverse: true },
          { key: "monthlyRevenue", label: "월 매출", baseline: 3.2, delta: revenueDelta, unit: "B", isInverse: false },
          { key: "newUsers", label: "월 신규 가입", baseline: 28, delta: newUsersDelta, unit: "K", isInverse: false },
        ],
        totalInvestment: params.adBudget + params.influencerBudget + params.asoInvestment + params.referralReward * 5,
        expectedROI: ((revenueDelta * 12 * 1000) / (params.adBudget + params.influencerBudget + params.asoInvestment)) * 100,
        breakeven: Math.ceil((params.adBudget + params.influencerBudget + params.asoInvestment) / (revenueDelta * 1000 * 0.32)),
        risks: [
          params.adBudget > 350 ? { level: "warning", text: "광고 효율 체감 구간 - ROI 하락 예상" } : null,
          cacDelta > 300 ? { level: "critical", text: "CAC 상승으로 수익성 악화 우려" } : null,
          params.referralReward > 12 ? { level: "info", text: "리퍼럴 보상이 높아 어뷰징 가능성" } : null,
        ].filter(Boolean),
      }
    }
    
    case "retention-improvement": {
      const onboardingEffect = params.onboardingRevamp * 0.08
      const pushEffect = params.pushOptimization * 0.12
      const loyaltyEffect = params.loyaltyProgram * 0.06
      const couponEffect = params.reengagementCoupon * 0.09
      
      const w4RetentionDelta = onboardingEffect + pushEffect + loyaltyEffect + couponEffect
      const ltvDelta = w4RetentionDelta * 850
      const churnDelta = -(onboardingEffect * 0.8 + loyaltyEffect * 0.5)
      const engagementDelta = (pushEffect + loyaltyEffect) * 0.015
      
      return {
        metrics: [
          { key: "w4Retention", label: "W4 리텐션", baseline: 49, delta: w4RetentionDelta, unit: "%", isInverse: false },
          { key: "ltv", label: "LTV", baseline: 42000, delta: ltvDelta, unit: "원", isInverse: false },
          { key: "churnRate", label: "이탈률", baseline: 15.2, delta: churnDelta, unit: "%", isInverse: true },
          { key: "engagementScore", label: "참여 점수", baseline: 6.8, delta: engagementDelta, unit: "점", isInverse: false },
        ],
        totalInvestment: params.onboardingRevamp + params.pushOptimization + params.loyaltyProgram + params.reengagementCoupon,
        expectedROI: ((ltvDelta * 185000 * 0.49) / (params.onboardingRevamp + params.pushOptimization + params.loyaltyProgram + params.reengagementCoupon) / 10000) * 100,
        breakeven: Math.ceil((params.onboardingRevamp + params.pushOptimization + params.loyaltyProgram + params.reengagementCoupon) / (ltvDelta * 0.185 * 0.49 / 1000)),
        risks: [
          params.reengagementCoupon > 100 ? { level: "warning", text: "쿠폰 남발로 브랜드 가치 훼손 우려" } : null,
          w4RetentionDelta < 5 ? { level: "info", text: "목표 달성에 추가 투자 필요" } : null,
          params.pushOptimization > 60 && params.onboardingRevamp < 40 ? { level: "warning", text: "온보딩 개선 없이 푸시만으로는 효과 제한적" } : null,
        ].filter(Boolean),
      }
    }
    
    case "conversion-optimization": {
      const uxEffect = params.uxRedesign * 0.025
      const aiEffect = params.aiRecommendation * 0.018
      const checkoutEffect = params.checkoutSimplify * 0.035
      const abandonEffect = params.abandonmentCoupon * 0.04
      
      const browseToCartDelta = uxEffect + aiEffect + abandonEffect
      const cartToOrderDelta = checkoutEffect + abandonEffect * 0.5
      const aovDelta = aiEffect * 280
      const frequencyDelta = (uxEffect + aiEffect) * 0.008
      
      return {
        metrics: [
          { key: "browseToCart", label: "탐색→장바구니", baseline: 45, delta: browseToCartDelta, unit: "%", isInverse: false },
          { key: "cartToOrder", label: "장바구니→주문", baseline: 62, delta: cartToOrderDelta, unit: "%", isInverse: false },
          { key: "avgOrderValue", label: "평균 주문금액", baseline: 28500, delta: aovDelta, unit: "원", isInverse: false },
          { key: "orderFrequency", label: "주문 빈도", baseline: 2.3, delta: frequencyDelta, unit: "회/월", isInverse: false },
        ],
        totalInvestment: params.uxRedesign + params.aiRecommendation + params.checkoutSimplify + params.abandonmentCoupon,
        expectedROI: ((browseToCartDelta * cartToOrderDelta * 185 * 28.5) / (params.uxRedesign + params.aiRecommendation + params.checkoutSimplify + params.abandonmentCoupon)) * 10,
        breakeven: Math.ceil((params.uxRedesign + params.aiRecommendation + params.checkoutSimplify + params.abandonmentCoupon) / ((browseToCartDelta * 0.45 * 185 * 28.5) / 100)),
        risks: [
          params.aiRecommendation > 300 ? { level: "info", text: "AI 시스템 구축에 6개월 이상 소요 예상" } : null,
          params.abandonmentCoupon > 80 ? { level: "warning", text: "이탈 방지 쿠폰 의존도 증가" } : null,
          browseToCartDelta < 5 ? { level: "warning", text: "전환율 개선 효과 미미 - UX 투자 확대 필요" } : null,
        ].filter(Boolean),
      }
    }
    
    case "subscription-expansion": {
      const planEffect = params.planDevelopment * 0.04
      const campaignEffect = params.launchCampaign * 0.05
      const discountEffect = params.annualDiscount * 0.8
      const benefitEffect = params.exclusiveBenefits * 0.06
      
      const subscriptionRateDelta = planEffect + campaignEffect + discountEffect * 0.1 + benefitEffect
      const mrrDelta = subscriptionRateDelta * 0.12
      const arpuDelta = (params.annualDiscount > 20 ? -1500 : 500) + benefitEffect * 150
      const subChurnDelta = -(benefitEffect * 0.3 + planEffect * 0.1)
      
      return {
        metrics: [
          { key: "subscriptionRate", label: "구독 비율", baseline: 12, delta: subscriptionRateDelta, unit: "%", isInverse: false },
          { key: "mrr", label: "MRR", baseline: 1.5, delta: mrrDelta, unit: "B", isInverse: false },
          { key: "subscriptionArpu", label: "구독 ARPU", baseline: 38500, delta: arpuDelta, unit: "원", isInverse: false },
          { key: "churnRate", label: "구독 이탈률", baseline: 5.2, delta: subChurnDelta, unit: "%", isInverse: true },
        ],
        totalInvestment: params.planDevelopment + params.launchCampaign + params.exclusiveBenefits,
        expectedROI: ((mrrDelta * 12 * 1000) / (params.planDevelopment + params.launchCampaign + params.exclusiveBenefits)) * 100,
        breakeven: Math.ceil((params.planDevelopment + params.launchCampaign + params.exclusiveBenefits) / (mrrDelta * 1000)),
        risks: [
          params.annualDiscount > 25 ? { level: "warning", text: "과도한 할인으로 수익성 악화" } : null,
          subscriptionRateDelta < 8 ? { level: "info", text: "목표 30% 달성을 위해 추가 전략 필요" } : null,
          params.launchCampaign > 250 && params.planDevelopment < 80 ? { level: "critical", text: "플랜 완성도 부족 상태에서 대규모 캠페인은 위험" } : null,
        ].filter(Boolean),
      }
    }
    
    case "regional-expansion": {
      const cityEffect = params.expansionCities * 25
      const partnerEffect = params.partnerAcquisition * 0.08
      const marketingEffect = params.localMarketing * 0.12
      const infraEffect = params.operationSetup * 0.05
      
      const coveredCitiesDelta = params.expansionCities
      const partnerStoresDelta = params.expansionCities * 45 + partnerEffect
      const regionalMauDelta = cityEffect + marketingEffect * 2
      const revenueDelta = regionalMauDelta * 0.018
      
      return {
        metrics: [
          { key: "coveredCities", label: "서비스 지역", baseline: 2, delta: coveredCitiesDelta, unit: "개", isInverse: false },
          { key: "partnerStores", label: "파트너 매장", baseline: 245, delta: partnerStoresDelta, unit: "개", isInverse: false },
          { key: "regionalMau", label: "지역 MAU", baseline: 0, delta: regionalMauDelta, unit: "K", isInverse: false },
          { key: "marketPotential", label: "시장 잠재력", baseline: 2.1, delta: revenueDelta, unit: "B", isInverse: false },
        ],
        totalInvestment: params.partnerAcquisition + params.localMarketing + params.operationSetup,
        expectedROI: ((revenueDelta * 12 * 1000) / (params.partnerAcquisition + params.localMarketing + params.operationSetup)) * 100,
        breakeven: Math.ceil((params.partnerAcquisition + params.localMarketing + params.operationSetup) / (revenueDelta * 1000 * 0.28)),
        risks: [
          params.expansionCities > 3 ? { level: "warning", text: "동시 다지역 확장으로 운영 리스크 증가" } : null,
          params.operationSetup < 150 && params.expansionCities > 2 ? { level: "critical", text: "운영 인프라 부족으로 서비스 품질 저하 우려" } : null,
          params.partnerAcquisition < 200 ? { level: "info", text: "파트너 확보 예산 부족 - 서비스 커버리지 제한적" } : null,
        ].filter(Boolean),
      }
    }
    
    case "ai-optimization": {
      const mlEffect = params.mlInvestment * 0.025
      const dataEffect = params.dataInfra * 0.02
      const chatbotEffect = params.chatbotDev * 0.035
      const pilotEffect = params.pilotRegions * 2.5
      
      const predictionDelta = mlEffect + dataEffect * 0.5
      const efficiencyDelta = mlEffect * 0.6 + pilotEffect
      const responseTimeDelta = -(chatbotEffect * 0.08)
      const costDelta = -(efficiencyDelta * 0.035)
      
      return {
        metrics: [
          { key: "predictionAccuracy", label: "예측 정확도", baseline: 78, delta: predictionDelta, unit: "%", isInverse: false },
          { key: "deliveryEfficiency", label: "배송 효율", baseline: 72, delta: efficiencyDelta, unit: "%", isInverse: false },
          { key: "csResponseTime", label: "CS 응답시간", baseline: 8.5, delta: responseTimeDelta, unit: "분", isInverse: true },
          { key: "operationCost", label: "운영 비용", baseline: 2.8, delta: costDelta, unit: "B", isInverse: true },
        ],
        totalInvestment: params.mlInvestment + params.dataInfra + params.chatbotDev,
        expectedROI: ((-costDelta * 12 * 1000) / (params.mlInvestment + params.dataInfra + params.chatbotDev)) * 100,
        breakeven: Math.ceil((params.mlInvestment + params.dataInfra + params.chatbotDev) / (-costDelta * 1000)),
        risks: [
          params.mlInvestment > 450 && params.dataInfra < 120 ? { level: "critical", text: "데이터 인프라 부족으로 ML 모델 성능 제한" } : null,
          params.pilotRegions > 4 ? { level: "warning", text: "파일럿 범위가 넓어 검증 기간 증가" } : null,
          predictionDelta < 8 ? { level: "info", text: "예측 정확도 개선 효과 제한적" } : null,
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
  const baseRevenue = scenarioId === "user-acquisition" ? 3.2 : 
                       scenarioId === "retention-improvement" ? 3.0 :
                       scenarioId === "conversion-optimization" ? 2.8 : 
                       scenarioId === "subscription-expansion" ? 1.5 :
                       scenarioId === "regional-expansion" ? 0.5 :
                       2.8
  
  const revenueMetric = deltas.metrics.find(m => m.key.includes("Revenue") || m.key.includes("mrr") || m.key === "marketPotential")
  const operationCostMetric = deltas.metrics.find(m => m.key === "operationCost")
  const revenueDelta = revenueMetric?.delta ?? (operationCostMetric ? -operationCostMetric.delta : 0.15)
  
  return Array.from({ length: months }, (_, i) => {
    const month = i + 1
    const rampUp = Math.min(1, month / 5) // 5개월에 걸쳐 점진적 효과
    const seasonality = 1 + Math.sin((month - 2) * Math.PI / 6) * 0.1
    
    return {
      month: `${month}월`,
      baseline: baseRevenue * seasonality,
      projected: (baseRevenue + revenueDelta * rampUp) * seasonality,
      delta: revenueDelta * rampUp * seasonality,
      cumulative: revenueDelta * rampUp * month * 0.75,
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

function RiskBadge({ level }: { level: string }) {
  const config = {
    critical: { icon: AlertTriangle, className: "text-red-400 bg-red-500/10" },
    warning: { icon: AlertTriangle, className: "text-amber-400 bg-amber-500/10" },
    info: { icon: Info, className: "text-blue-400 bg-blue-500/10" },
  }
  const { icon: Icon, className } = config[level as keyof typeof config] || config.info
  return (
    <div className={cn("p-1 rounded", className)}>
      <Icon className="w-3.5 h-3.5" />
    </div>
  )
}

export default function O2OSimulationPage() {
  const [selectedScenario, setSelectedScenario] = useState(insightScenarios[0])
  const [params, setParams] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {}
    insightScenarios[0].parameters.forEach(p => { initial[p.key] = p.default })
    return initial
  })
  const [isRunning, setIsRunning] = useState(false)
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
    const baseValue = selectedScenario.baselineMetrics.monthlyRevenue || 
                      selectedScenario.baselineMetrics.mrr || 
                      selectedScenario.baselineMetrics.marketPotential || 3.0
    
    const data: Array<{ name: string, value: number, fill: string, isTotal?: boolean }> = [
      { name: "기준선", value: baseValue, fill: CHART_COLORS.secondary },
    ]
    
    selectedScenario.parameters.forEach((param, idx) => {
      const paramRatio = params[param.key] / (param.default || 1)
      const baseEffect = (results.metrics[0]?.delta || 0.1) * 0.25 * paramRatio
      data.push({
        name: param.label.slice(0, 6),
        value: Math.abs(baseEffect),
        fill: baseEffect >= 0 ? CHART_COLORS.positive : CHART_COLORS.negative,
      })
    })
    
    const total = data.reduce((sum, d, idx) => idx === 0 ? d.value : sum + d.value, 0)
    data.push({ name: "예상 결과", value: total, fill: CHART_COLORS.primary, isTotal: true })
    
    return data
  }, [selectedScenario, params, results])

  const ScenarioIcon = selectedScenario.icon

  return (
    <div className="min-h-screen">
      <PortalHeader 
        title="O2O Simulation Lab" 
        subtitle="Strategic Insights 기반 O2O 비즈니스 가상 시뮬레이션"
      />

      <div className="p-6 space-y-6">
        {/* Scenario Selector */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/10">
                  <Smartphone className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <CardTitle className="text-base">O2O Strategic Insights 연계 시나리오</CardTitle>
                  <CardDescription>O2O 인사이트에서 도출된 액션 플랜을 시뮬레이션합니다</CardDescription>
                </div>
              </div>
              <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30">
                {insightScenarios.length}개 시나리오
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {insightScenarios.map((scenario) => {
                const Icon = scenario.icon
                return (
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
                      <div className={cn(
                        "p-1.5 rounded",
                        selectedScenario.id === scenario.id ? "bg-cyan-500/20" : "bg-secondary"
                      )}>
                        <Icon className={cn(
                          "w-4 h-4",
                          selectedScenario.id === scenario.id ? "text-cyan-400" : "text-muted-foreground"
                        )} />
                      </div>
                      <PriorityBadge priority={scenario.priority} />
                    </div>
                    <h3 className="text-sm font-medium mb-1 line-clamp-1">{scenario.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{scenario.description}</p>
                  </button>
                )
              })}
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
                      {param.unit === "₩M" ? `₩${params[param.key]}M` : 
                       param.unit === "₩K" ? `₩${params[param.key]}K` :
                       `${params[param.key]}${param.unit}`}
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
                    <span>{param.unit === "₩M" || param.unit === "₩K" ? `₩${param.min}` : param.min}{param.unit !== "₩M" && param.unit !== "₩K" ? param.unit : ""}</span>
                    <span>{param.unit === "₩M" || param.unit === "₩K" ? `₩${param.max}` : param.max}{param.unit !== "₩M" && param.unit !== "₩K" ? param.unit : ""}</span>
                  </div>
                </div>
              ))}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-border space-y-2">
                <Button 
                  className="w-full bg-cyan-600 hover:bg-cyan-700"
                  onClick={handleRunSimulation}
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
            {/* KPI Delta Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {results.metrics && results.metrics.length > 0 ? results.metrics.map((metric) => (
                <Card key={metric.key} className="bg-card border-border">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">{metric.label}</span>
                      <DeltaIndicator value={metric.delta ?? 0} isInverse={metric.isInverse ?? false} />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold">
                        {((metric.baseline ?? 0) + (metric.delta ?? 0)).toFixed(metric.unit === "원" || metric.unit === "K" ? 0 : 1)}
                      </span>
                      <span className="text-xs text-muted-foreground">{metric.unit}</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-1">
                      기준: {(metric.baseline ?? 0).toLocaleString()}{metric.unit}
                    </div>
                  </CardContent>
                </Card>
              )) : (
                <Card className="col-span-4 bg-card border-border">
                  <CardContent className="p-4 text-center text-muted-foreground">
                    시나리오를 선택하세요
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-3">
              <Card className="bg-card border-border">
                <CardContent className="p-4 text-center">
                  <DollarSign className="w-5 h-5 text-cyan-400 mx-auto mb-2" />
                  <div className="text-xs text-muted-foreground mb-1">총 투자</div>
                  <div className="text-lg font-bold">₩{results.totalInvestment.toLocaleString()}M</div>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardContent className="p-4 text-center">
                  <Target className="w-5 h-5 text-green-400 mx-auto mb-2" />
                  <div className="text-xs text-muted-foreground mb-1">예상 ROI</div>
                  <div className={cn("text-lg font-bold", results.expectedROI > 100 ? "text-green-400" : results.expectedROI > 50 ? "text-amber-400" : "text-red-400")}>
                    {results.expectedROI.toFixed(0)}%
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardContent className="p-4 text-center">
                  <Clock className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                  <div className="text-xs text-muted-foreground mb-1">손익분기점</div>
                  <div className="text-lg font-bold">{results.breakeven}개월</div>
                </CardContent>
              </Card>
            </div>

            {/* Revenue Projection Chart */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-cyan-400" />
                    <CardTitle className="text-sm">12개월 매출 전망</CardTitle>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-neutral-500" />
                      <span className="text-muted-foreground">기준선</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                      <span className="text-muted-foreground">예상</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[240px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={projectionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                      <XAxis 
                        dataKey="month" 
                        tick={{ fill: CHART_COLORS.axis, fontSize: 10 }}
                        axisLine={{ stroke: CHART_COLORS.grid }}
                      />
                      <YAxis 
                        tick={{ fill: CHART_COLORS.axis, fontSize: 10 }}
                        axisLine={{ stroke: CHART_COLORS.grid }}
                        tickFormatter={(v) => `${v}B`}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: "#1a1a1a", 
                          border: "1px solid #333",
                          borderRadius: "8px",
                          fontSize: "12px"
                        }}
                        formatter={(value: number, name: string) => [
                          `₩${value.toFixed(2)}B`,
                          name === "baseline" ? "기준선" : name === "projected" ? "예상 매출" : "Delta"
                        ]}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="baseline" 
                        fill={CHART_COLORS.secondary}
                        fillOpacity={0.2}
                        stroke={CHART_COLORS.secondary}
                        strokeWidth={1}
                        strokeDasharray="4 4"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="projected" 
                        stroke={CHART_COLORS.primary}
                        strokeWidth={2}
                        dot={{ fill: CHART_COLORS.primary, r: 3 }}
                      />
                      <Bar dataKey="delta" fill={CHART_COLORS.positive} fillOpacity={0.5} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Waterfall & Risk Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Waterfall Chart */}
              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    <CardTitle className="text-sm">Factor별 Delta 분해</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={waterfallData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} horizontal={false} />
                        <XAxis 
                          type="number"
                          tick={{ fill: CHART_COLORS.axis, fontSize: 10 }}
                          axisLine={{ stroke: CHART_COLORS.grid }}
                          tickFormatter={(v) => `${v.toFixed(1)}B`}
                        />
                        <YAxis 
                          type="category"
                          dataKey="name"
                          tick={{ fill: CHART_COLORS.axis, fontSize: 9 }}
                          axisLine={{ stroke: CHART_COLORS.grid }}
                          width={55}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: "#1a1a1a", 
                            border: "1px solid #333",
                            borderRadius: "8px",
                            fontSize: "12px"
                          }}
                          formatter={(value: number) => [`₩${value.toFixed(2)}B`, "값"]}
                        />
                        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                          {waterfallData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Risk Analysis */}
              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <CardTitle className="text-sm">리스크 분석</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  {results.risks.length > 0 ? (
                    <div className="space-y-3">
                      {results.risks.map((risk, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-secondary/30 rounded-lg">
                          <RiskBadge level={risk?.level || "info"} />
                          <p className="text-xs text-muted-foreground flex-1">{risk?.text}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-[160px] text-center">
                      <CheckCircle2 className="w-8 h-8 text-green-400 mb-2" />
                      <p className="text-sm font-medium">리스크 없음</p>
                      <p className="text-xs text-muted-foreground">현재 파라미터 설정에서 주요 리스크가 감지되지 않았습니다</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Saved Scenarios Comparison */}
            {savedScenarios.length > 0 && (
              <Card className="bg-card border-border">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <CardTitle className="text-sm">저장된 시나리오 비교</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-2 px-3 text-muted-foreground font-medium">시나리오</th>
                          <th className="text-right py-2 px-3 text-muted-foreground font-medium">총 투자</th>
                          <th className="text-right py-2 px-3 text-muted-foreground font-medium">ROI</th>
                          <th className="text-right py-2 px-3 text-muted-foreground font-medium">손익분기</th>
                        </tr>
                      </thead>
                      <tbody>
                        {savedScenarios.map((scenario, idx) => (
                          <tr key={idx} className="border-b border-border/50">
                            <td className="py-2 px-3 font-medium">{scenario.name}</td>
                            <td className="py-2 px-3 text-right">₩{scenario.results.totalInvestment.toLocaleString()}M</td>
                            <td className={cn("py-2 px-3 text-right font-medium", scenario.results.expectedROI > 100 ? "text-green-400" : "text-amber-400")}>
                              {scenario.results.expectedROI.toFixed(0)}%
                            </td>
                            <td className="py-2 px-3 text-right">{scenario.results.breakeven}개월</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
