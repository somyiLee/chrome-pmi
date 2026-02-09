"use client"

import React from "react"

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
  Building2,
  Zap,
  Settings,
  BarChart3,
  Info,
  Clock,
  Save,
  Users,
  Briefcase,
  Shield,
  Handshake,
  UserPlus,
  GraduationCap,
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
  primary: "#f59e0b",
  secondary: "#a3a3a3",
  positive: "#4ade80",
  warning: "#facc15",
  negative: "#f87171",
  purple: "#a78bfa",
  cyan: "#22d3ee",
  grid: "#333333",
  axis: "#737373",
}

// Strategic scenarios from B2B Insights
const insightScenarios = [
  {
    id: "at-risk-accounts",
    source: "B2B Strategic Insights",
    title: "위험 계정 긴급 대응",
    description: "Health Score 50 미만 계정 2건(Marriott, Lotte Hotel) 이탈 방지. 연간 계약 ₩560M 유지 목표",
    priority: "critical",
    baselineMetrics: {
      atRiskAccounts: 2,
      atRiskValue: 560,
      renewalRate: 92,
      healthScore: 38.5,
    },
    parameters: [
      { key: "executiveMeetings", label: "임원 미팅 횟수", unit: "회", min: 0, max: 10, default: 4, step: 1 },
      { key: "serviceCredit", label: "서비스 크레딧", unit: "₩M", min: 0, max: 100, default: 30, step: 5 },
      { key: "dedicatedSupport", label: "전담 인력 배치", unit: "명", min: 0, max: 5, default: 2, step: 1 },
      { key: "priceDiscount", label: "가격 할인율", unit: "%", min: 0, max: 20, default: 10, step: 2 },
    ],
  },
  {
    id: "win-rate-improvement",
    source: "B2B Strategic Insights",
    title: "파이프라인 Win Rate 개선",
    description: "현재 Win Rate 34%를 40%로 개선. 제안서 품질 향상 및 영업 프로세스 최적화",
    priority: "critical",
    baselineMetrics: {
      winRate: 34,
      pipelineValue: 420,
      avgDealSize: 28,
      salesCycle: 45,
    },
    parameters: [
      { key: "proposalTraining", label: "제안서 교육 투자", unit: "₩M", min: 0, max: 100, default: 30, step: 5 },
      { key: "salesTools", label: "세일즈 툴 투자", unit: "₩M", min: 0, max: 80, default: 25, step: 5 },
      { key: "competitiveIntel", label: "경쟁 분석 투자", unit: "₩M", min: 0, max: 50, default: 15, step: 5 },
      { key: "dealReviewFreq", label: "딜 리뷰 빈도", unit: "회/주", min: 1, max: 5, default: 2, step: 1 },
    ],
  },
  {
    id: "enterprise-expansion",
    source: "B2B Strategic Insights",
    title: "Enterprise 세그먼트 공략",
    description: "대기업 10개 신규 수주 목표. 연간 계약 ₩50M 이상 규모",
    priority: "high",
    baselineMetrics: {
      enterpriseAccounts: 5,
      avgContractValue: 52,
      marketPenetration: 8.5,
      brandAwareness: 45,
    },
    parameters: [
      { key: "salesTeamExpansion", label: "Enterprise 영업팀", unit: "명", min: 0, max: 10, default: 4, step: 1 },
      { key: "marketingBudget", label: "타겟 마케팅", unit: "₩M", min: 0, max: 200, default: 80, step: 10 },
      { key: "referenceProgram", label: "레퍼런스 프로그램", unit: "₩M", min: 0, max: 50, default: 20, step: 5 },
      { key: "eventSponsorship", label: "산업 이벤트 스폰서", unit: "₩M", min: 0, max: 100, default: 40, step: 10 },
    ],
  },
  {
    id: "hotel-recovery",
    source: "B2B Strategic Insights",
    title: "Hotel 세그먼트 역성장 전환",
    description: "Hotel 세그먼트 YoY -3.2% 역성장을 +5%로 전환. 서비스 차별화 및 가격 경쟁력 확보",
    priority: "high",
    baselineMetrics: {
      hotelRevenue: 765,
      hotelYoY: -3.2,
      hotelRetention: 88.5,
      competitorLoss: 8,
    },
    parameters: [
      { key: "premiumService", label: "프리미엄 서비스 개발", unit: "₩M", min: 0, max: 150, default: 60, step: 10 },
      { key: "priceAdjustment", label: "가격 조정", unit: "%", min: -15, max: 10, default: -5, step: 1 },
      { key: "accountManagers", label: "전담 AM 배치", unit: "명", min: 0, max: 8, default: 3, step: 1 },
      { key: "loyaltyProgram", label: "로열티 프로그램", unit: "₩M", min: 0, max: 80, default: 25, step: 5 },
    ],
  },
  {
    id: "education-market",
    source: "B2B Strategic Insights",
    title: "Education 시장 신규 진출",
    description: "대학교, 연구기관 등 Education 세그먼트 신규 개척. 연간 ₩180M 신규 매출 목표",
    priority: "medium",
    baselineMetrics: {
      targetInstitutions: 50,
      avgContractValue: 3.6,
      marketSize: 850,
      currentShare: 0,
    },
    parameters: [
      { key: "salesReps", label: "Education 영업 담당", unit: "명", min: 0, max: 6, default: 2, step: 1 },
      { key: "pilotProgram", label: "파일럿 프로그램", unit: "₩M", min: 0, max: 50, default: 20, step: 5 },
      { key: "pricingDiscount", label: "Education 할인율", unit: "%", min: 0, max: 40, default: 25, step: 5 },
      { key: "partnershipDev", label: "제휴 개발", unit: "₩M", min: 0, max: 30, default: 10, step: 5 },
    ],
  },
  {
    id: "team-expansion",
    source: "B2B Strategic Insights",
    title: "B2B 영업팀 50% 확대",
    description: "현재 영업팀 12명에서 18명으로 확대. 신규 세그먼트 및 Enterprise 공략 인력 확보",
    priority: "medium",
    baselineMetrics: {
      currentTeamSize: 12,
      revenuePerRep: 142,
      coverageRatio: 65,
      avgRampTime: 4,
    },
    parameters: [
      { key: "newHires", label: "신규 채용", unit: "명", min: 0, max: 10, default: 6, step: 1 },
      { key: "recruitmentCost", label: "채용 비용", unit: "₩M", min: 0, max: 100, default: 45, step: 5 },
      { key: "trainingInvestment", label: "교육 투자", unit: "₩M", min: 0, max: 80, default: 30, step: 5 },
      { key: "salaryPremium", label: "급여 프리미엄", unit: "%", min: 0, max: 30, default: 15, step: 5 },
    ],
  },
]

// Delta calculation functions for B2B scenarios
const calculateScenarioDeltas = (scenarioId: string, params: Record<string, number>) => {
  switch (scenarioId) {
    case "at-risk-accounts": {
      const meetingEffect = params.executiveMeetings * 3.5
      const creditEffect = params.serviceCredit * 0.4
      const supportEffect = params.dedicatedSupport * 8
      const discountEffect = params.priceDiscount * 1.2
      
      const healthScoreDelta = meetingEffect + supportEffect * 0.5 + creditEffect * 0.3
      const renewalProbability = Math.min(95, 60 + healthScoreDelta * 0.5)
      const retentionDelta = (renewalProbability - 60) * 0.06
      const valueRetained = 560 * (renewalProbability / 100)
      
      return {
        metrics: [
          { key: "healthScore", label: "Health Score", baseline: 38.5, delta: healthScoreDelta, unit: "점", isInverse: false },
          { key: "renewalProb", label: "갱신 확률", baseline: 60, delta: renewalProbability - 60, unit: "%", isInverse: false },
          { key: "renewalRate", label: "전체 갱신율", baseline: 92, delta: retentionDelta, unit: "%", isInverse: false },
          { key: "retainedValue", label: "유지 계약액", baseline: 336, delta: valueRetained - 336, unit: "M", isInverse: false },
        ],
        totalInvestment: params.serviceCredit + params.dedicatedSupport * 60 + params.priceDiscount * 5.6,
        expectedROI: ((valueRetained - 336) / (params.serviceCredit + params.dedicatedSupport * 60 + params.priceDiscount * 5.6)) * 100,
        breakeven: 1,
        risks: [
          params.priceDiscount > 15 ? { level: "warning", text: "과도한 할인으로 수익성 악화 우려" } : null,
          healthScoreDelta < 20 ? { level: "info", text: "Health Score 회복 효과 제한적" } : null,
          renewalProbability < 75 ? { level: "critical", text: "이탈 위험 여전히 높음 - 추가 조치 필요" } : null,
        ].filter(Boolean),
      }
    }
    
    case "win-rate-improvement": {
      const proposalEffect = params.proposalTraining * 0.08
      const toolsEffect = params.salesTools * 0.06
      const intelEffect = params.competitiveIntel * 0.1
      const reviewEffect = params.dealReviewFreq * 1.5
      
      const winRateDelta = proposalEffect + toolsEffect + intelEffect + reviewEffect
      const newWinRate = Math.min(50, 34 + winRateDelta)
      const additionalWins = (winRateDelta / 100) * 420
      const cycleDelta = -(toolsEffect + reviewEffect) * 0.8
      
      return {
        metrics: [
          { key: "winRate", label: "Win Rate", baseline: 34, delta: winRateDelta, unit: "%", isInverse: false },
          { key: "additionalWins", label: "추가 수주액", baseline: 0, delta: additionalWins, unit: "M", isInverse: false },
          { key: "salesCycle", label: "영업 사이클", baseline: 45, delta: cycleDelta, unit: "일", isInverse: true },
          { key: "avgDealSize", label: "평균 딜 규모", baseline: 28, delta: intelEffect * 2, unit: "M", isInverse: false },
        ],
        totalInvestment: params.proposalTraining + params.salesTools + params.competitiveIntel,
        expectedROI: (additionalWins / (params.proposalTraining + params.salesTools + params.competitiveIntel)) * 100,
        breakeven: Math.ceil((params.proposalTraining + params.salesTools + params.competitiveIntel) / (additionalWins * 0.35 / 12)),
        risks: [
          winRateDelta < 4 ? { level: "warning", text: "Win Rate 개선 효과 미미 - 전략 재검토 필요" } : null,
          params.dealReviewFreq > 4 ? { level: "info", text: "과도한 리뷰로 영업 생산성 저하 가능" } : null,
          cycleDelta > -3 ? { level: "info", text: "영업 사이클 단축 효과 제한적" } : null,
        ].filter(Boolean),
      }
    }
    
    case "enterprise-expansion": {
      const teamEffect = params.salesTeamExpansion * 1.8
      const marketingEffect = params.marketingBudget * 0.025
      const referenceEffect = params.referenceProgram * 0.15
      const eventEffect = params.eventSponsorship * 0.03
      
      const newAccounts = Math.floor(teamEffect + marketingEffect + referenceEffect + eventEffect)
      const penetrationDelta = newAccounts * 0.8
      const brandDelta = marketingEffect * 3 + eventEffect * 2
      const revenueImpact = newAccounts * 52
      
      return {
        metrics: [
          { key: "newAccounts", label: "신규 대기업", baseline: 0, delta: newAccounts, unit: "개", isInverse: false },
          { key: "penetration", label: "시장 침투율", baseline: 8.5, delta: penetrationDelta, unit: "%", isInverse: false },
          { key: "brandAwareness", label: "브랜드 인지도", baseline: 45, delta: brandDelta, unit: "%", isInverse: false },
          { key: "revenueImpact", label: "연간 매출 기여", baseline: 0, delta: revenueImpact, unit: "M", isInverse: false },
        ],
        totalInvestment: params.salesTeamExpansion * 120 + params.marketingBudget + params.referenceProgram + params.eventSponsorship,
        expectedROI: (revenueImpact / (params.salesTeamExpansion * 120 + params.marketingBudget + params.referenceProgram + params.eventSponsorship)) * 100,
        breakeven: Math.ceil((params.salesTeamExpansion * 120 + params.marketingBudget + params.referenceProgram + params.eventSponsorship) / (revenueImpact * 0.4 / 12)),
        risks: [
          newAccounts < 5 ? { level: "warning", text: "Enterprise 수주 목표 달성 어려움" } : null,
          params.salesTeamExpansion < 3 ? { level: "critical", text: "인력 부족으로 커버리지 제한" } : null,
          params.referenceProgram < 15 ? { level: "info", text: "레퍼런스 부족으로 신뢰 구축 어려움" } : null,
        ].filter(Boolean),
      }
    }
    
    case "hotel-recovery": {
      const premiumEffect = params.premiumService * 0.05
      const priceEffect = params.priceAdjustment * -0.8
      const amEffect = params.accountManagers * 2.5
      const loyaltyEffect = params.loyaltyProgram * 0.08
      
      const yoyDelta = premiumEffect + priceEffect + amEffect + loyaltyEffect + 3.2
      const retentionDelta = amEffect * 0.8 + loyaltyEffect * 0.5
      const competitorDelta = -(priceEffect * 0.5 + premiumEffect * 0.3)
      const revenueImpact = 765 * (yoyDelta / 100)
      
      return {
        metrics: [
          { key: "hotelYoY", label: "Hotel YoY", baseline: -3.2, delta: yoyDelta, unit: "%", isInverse: false },
          { key: "retention", label: "Hotel 리텐션", baseline: 88.5, delta: retentionDelta, unit: "%", isInverse: false },
          { key: "competitorLoss", label: "경쟁사 이탈", baseline: 8, delta: competitorDelta, unit: "건", isInverse: true },
          { key: "revenueImpact", label: "매출 영향", baseline: 0, delta: revenueImpact, unit: "M", isInverse: false },
        ],
        totalInvestment: params.premiumService + params.accountManagers * 80 + params.loyaltyProgram + Math.abs(params.priceAdjustment) * 7.65,
        expectedROI: (revenueImpact * 12 / (params.premiumService + params.accountManagers * 80 + params.loyaltyProgram)) * 100,
        breakeven: Math.ceil((params.premiumService + params.accountManagers * 80 + params.loyaltyProgram) / (revenueImpact * 0.38)),
        risks: [
          params.priceAdjustment < -10 ? { level: "warning", text: "과도한 가격 인하로 마진 악화" } : null,
          yoyDelta < 5 ? { level: "info", text: "성장 전환 목표 달성 어려움" } : null,
          retentionDelta < 3 ? { level: "warning", text: "리텐션 개선 효과 미미" } : null,
        ].filter(Boolean),
      }
    }
    
    case "education-market": {
      const salesEffect = params.salesReps * 8
      const pilotEffect = params.pilotProgram * 0.3
      const pricingEffect = params.pricingDiscount * 0.15
      const partnerEffect = params.partnershipDev * 0.4
      
      const newInstitutions = Math.floor(salesEffect + pilotEffect + pricingEffect + partnerEffect)
      const marketShare = (newInstitutions / 50) * 100
      const avgContractDelta = -params.pricingDiscount * 0.036 + partnerEffect * 0.02
      const annualRevenue = newInstitutions * (3.6 - params.pricingDiscount * 0.036)
      
      return {
        metrics: [
          { key: "newInstitutions", label: "계약 기관 수", baseline: 0, delta: newInstitutions, unit: "개", isInverse: false },
          { key: "marketShare", label: "Education 점유율", baseline: 0, delta: marketShare, unit: "%", isInverse: false },
          { key: "avgContract", label: "평균 계약액", baseline: 3.6, delta: avgContractDelta, unit: "M", isInverse: false },
          { key: "annualRevenue", label: "연간 매출", baseline: 0, delta: annualRevenue, unit: "M", isInverse: false },
        ],
        totalInvestment: params.salesReps * 80 + params.pilotProgram + params.partnershipDev,
        expectedROI: (annualRevenue / (params.salesReps * 80 + params.pilotProgram + params.partnershipDev)) * 100,
        breakeven: Math.ceil((params.salesReps * 80 + params.pilotProgram + params.partnershipDev) / (annualRevenue * 0.35 / 12)),
        risks: [
          params.pricingDiscount > 30 ? { level: "warning", text: "과도한 할인으로 수익성 저하" } : null,
          newInstitutions < 15 ? { level: "info", text: "진출 속도 느림 - 전략 강화 필요" } : null,
          params.salesReps < 2 ? { level: "critical", text: "인력 부족으로 시장 개척 어려움" } : null,
        ].filter(Boolean),
      }
    }
    
    case "team-expansion": {
      const hiresEffect = params.newHires
      const recruitmentQuality = params.recruitmentCost / params.newHires
      const trainingQuality = params.trainingInvestment / params.newHires
      const rampEfficiency = trainingQuality * 0.1
      
      const newTeamSize = 12 + params.newHires
      const coverageDelta = params.newHires * 5.8
      const rampTimeDelta = -rampEfficiency
      const revenuePerRepDelta = (recruitmentQuality * 0.3 + trainingQuality * 0.4) - params.salaryPremium * 0.5
      const totalRevenueImpact = params.newHires * (142 + revenuePerRepDelta) * 0.6
      
      return {
        metrics: [
          { key: "teamSize", label: "총 팀 규모", baseline: 12, delta: params.newHires, unit: "명", isInverse: false },
          { key: "coverage", label: "커버리지", baseline: 65, delta: coverageDelta, unit: "%", isInverse: false },
          { key: "rampTime", label: "Ramp-up 기간", baseline: 4, delta: rampTimeDelta, unit: "개월", isInverse: true },
          { key: "revenueImpact", label: "연간 매출 기여", baseline: 0, delta: totalRevenueImpact, unit: "M", isInverse: false },
        ],
        totalInvestment: params.recruitmentCost + params.trainingInvestment + params.newHires * params.salaryPremium * 0.8 * 12,
        expectedROI: (totalRevenueImpact / (params.recruitmentCost + params.trainingInvestment + params.newHires * params.salaryPremium * 0.8)) * 100,
        breakeven: Math.ceil((params.recruitmentCost + params.trainingInvestment) / (totalRevenueImpact * 0.35 / 12)),
        risks: [
          recruitmentQuality < 6 ? { level: "warning", text: "채용 투자 부족으로 인재 확보 어려움" } : null,
          trainingQuality < 4 ? { level: "critical", text: "교육 부족으로 성과 저하 우려" } : null,
          params.salaryPremium > 20 ? { level: "info", text: "인건비 부담으로 수익성 압박" } : null,
        ].filter(Boolean),
      }
    }
    
    default:
      return { metrics: [], totalInvestment: 0, expectedROI: 0, breakeven: 0, risks: [] }
  }
}

// Monthly projection generator for B2B
const generateProjection = (scenarioId: string, params: Record<string, number>, months: number = 12) => {
  const deltas = calculateScenarioDeltas(scenarioId, params)
  const baseRevenue = scenarioId === "at-risk-accounts" ? 46.7 :
                      scenarioId === "win-rate-improvement" ? 14 :
                      scenarioId === "enterprise-expansion" ? 0 :
                      scenarioId === "hotel-recovery" ? 63.8 :
                      scenarioId === "education-market" ? 0 : 
                      12 * 142 / 1000
  
  const impactMetric = deltas.metrics.find(m => m.key.includes("revenue") || m.key.includes("Revenue") || m.key.includes("Impact") || m.key.includes("Wins"))
  const monthlyImpact = (impactMetric?.delta || 0) / 12
  
  return Array.from({ length: months }, (_, i) => {
    const month = i + 1
    const rampUp = Math.min(1, month / 5)
    const seasonality = 1 + Math.sin((month - 2) * Math.PI / 6) * 0.06
    
    return {
      month: `${month}월`,
      baseline: baseRevenue * seasonality / 12,
      projected: (baseRevenue / 12 + monthlyImpact * rampUp) * seasonality,
      delta: monthlyImpact * rampUp * seasonality,
      cumulative: monthlyImpact * rampUp * month * 0.85,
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

function ScenarioIcon({ scenarioId }: { scenarioId: string }) {
  const icons: Record<string, React.ReactNode> = {
    "at-risk-accounts": <Shield className="w-4 h-4" />,
    "win-rate-improvement": <Target className="w-4 h-4" />,
    "enterprise-expansion": <Building2 className="w-4 h-4" />,
    "hotel-recovery": <Briefcase className="w-4 h-4" />,
    "education-market": <GraduationCap className="w-4 h-4" />,
    "team-expansion": <Users className="w-4 h-4" />,
  }
  return icons[scenarioId] || <Zap className="w-4 h-4" />
}

export default function B2BSimulationPage() {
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

  // Delta breakdown data
  const deltaBreakdown = useMemo(() => {
    return selectedScenario.parameters.map((param, idx) => {
      const baseValue = param.default
      const currentValue = params[param.key]
      const change = ((currentValue - baseValue) / baseValue) * 100
      const impact = results.metrics[0]?.delta * (currentValue / baseValue) * 0.25
      
      return {
        name: param.label,
        change: change,
        impact: impact,
        value: currentValue,
        baseline: baseValue,
        unit: param.unit,
      }
    })
  }, [selectedScenario, params, results])

  return (
    <div className="min-h-screen">
      <PortalHeader 
        title="B2B Simulation Lab" 
        subtitle="Strategic Insights 기반 B2B 가상 시뮬레이션 환경"
      />

      <div className="p-6 space-y-6">
        {/* Scenario Selector */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10">
                  <Lightbulb className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <CardTitle className="text-base">B2B Strategic Insights 연계 시나리오</CardTitle>
                  <CardDescription>B2B 인사이트에서 도출된 액션 플랜을 시뮬레이션합니다</CardDescription>
                </div>
              </div>
              <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/30">
                {insightScenarios.length}개 시나리오
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {insightScenarios.map((scenario) => (
                <button
                  key={scenario.id}
                  onClick={() => handleScenarioChange(scenario.id)}
                  className={cn(
                    "p-4 rounded-lg border text-left transition-all",
                    selectedScenario.id === scenario.id
                      ? "border-amber-500 bg-amber-500/10"
                      : "border-border bg-secondary/30 hover:border-amber-500/50"
                  )}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={cn(
                      "p-1.5 rounded",
                      selectedScenario.id === scenario.id ? "bg-amber-500/20 text-amber-400" : "bg-secondary text-muted-foreground"
                    )}>
                      <ScenarioIcon scenarioId={scenario.id} />
                    </div>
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
                  <Settings className="w-4 h-4 text-amber-400" />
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
                    <span>{param.unit === "₩M" ? `₩${param.min}M` : `${param.min}${param.unit}`}</span>
                    <span className="text-amber-400/60">기본: {param.unit === "₩M" ? `₩${param.default}M` : `${param.default}${param.unit}`}</span>
                    <span>{param.unit === "₩M" ? `₩${param.max}M` : `${param.max}${param.unit}`}</span>
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-border space-y-2">
                <Button 
                  className="w-full bg-amber-600 hover:bg-amber-700" 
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
                <Button variant="outline" className="w-full bg-transparent" onClick={handleSaveScenario}>
                  <Save className="w-4 h-4 mr-2" />
                  시나리오 저장
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* KPI Results */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-amber-400" />
                  <CardTitle className="text-sm">시뮬레이션 결과 - KPI Delta 분석</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {results.metrics.map((metric) => (
                    <div key={metric.key} className="bg-secondary/30 rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">{metric.label}</div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-semibold">
                          {(metric.baseline + metric.delta).toFixed(1)}{metric.unit}
                        </span>
                        <DeltaIndicator value={metric.delta} isInverse={metric.isInverse} />
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-1">
                        기준선: {metric.baseline}{metric.unit}
                      </div>
                    </div>
                  ))}
                </div>

                {/* ROI Summary */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-amber-500/5 rounded-lg border border-amber-500/20">
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">총 투자액</div>
                    <div className="text-lg font-semibold text-amber-400">₩{results.totalInvestment.toFixed(0)}M</div>
                  </div>
                  <div className="text-center border-x border-amber-500/20">
                    <div className="text-xs text-muted-foreground mb-1">예상 ROI</div>
                    <div className={cn("text-lg font-semibold", results.expectedROI > 100 ? "text-green-400" : "text-amber-400")}>
                      {results.expectedROI.toFixed(0)}%
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">손익분기점</div>
                    <div className="text-lg font-semibold">{results.breakeven}개월</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Factor Delta Table */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <CardTitle className="text-sm">Factor별 Delta 분해</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-3 text-xs text-muted-foreground font-medium">Factor</th>
                        <th className="text-right py-2 px-3 text-xs text-muted-foreground font-medium">기준값</th>
                        <th className="text-right py-2 px-3 text-xs text-muted-foreground font-medium">현재값</th>
                        <th className="text-right py-2 px-3 text-xs text-muted-foreground font-medium">변화율</th>
                        <th className="text-right py-2 px-3 text-xs text-muted-foreground font-medium">KPI 영향</th>
                      </tr>
                    </thead>
                    <tbody>
                      {deltaBreakdown.map((item, idx) => (
                        <tr key={idx} className="border-b border-border/50">
                          <td className="py-2 px-3 font-medium">{item.name}</td>
                          <td className="py-2 px-3 text-right text-muted-foreground">
                            {item.unit === "₩M" ? `₩${item.baseline}M` : `${item.baseline}${item.unit}`}
                          </td>
                          <td className="py-2 px-3 text-right">
                            {item.unit === "₩M" ? `₩${item.value}M` : `${item.value}${item.unit}`}
                          </td>
                          <td className="py-2 px-3 text-right">
                            <span className={cn(
                              "text-xs font-medium",
                              item.change > 0 ? "text-green-400" : item.change < 0 ? "text-red-400" : "text-muted-foreground"
                            )}>
                              {item.change > 0 ? "+" : ""}{item.change.toFixed(1)}%
                            </span>
                          </td>
                          <td className="py-2 px-3 text-right">
                            <span className={cn(
                              "text-xs font-medium",
                              item.impact > 0 ? "text-green-400" : item.impact < 0 ? "text-red-400" : "text-muted-foreground"
                            )}>
                              {item.impact > 0 ? "+" : ""}{item.impact.toFixed(2)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Projection Chart */}
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-amber-400" />
                  <CardTitle className="text-sm">12개월 예상 효과</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64">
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
                        tickFormatter={(v) => `₩${v.toFixed(1)}B`}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1a1a1a', 
                          border: '1px solid #333',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                        formatter={(value: number, name: string) => [
                          `₩${value.toFixed(2)}B`,
                          name === 'baseline' ? '기준선' : name === 'projected' ? '예상' : '누적 Delta'
                        ]}
                      />
                      <Legend 
                        formatter={(value) => value === 'baseline' ? '기준선' : value === 'projected' ? '예상 매출' : '누적 효과'}
                      />
                      <Area
                        type="monotone"
                        dataKey="baseline"
                        fill={CHART_COLORS.secondary}
                        fillOpacity={0.2}
                        stroke={CHART_COLORS.secondary}
                        strokeDasharray="5 5"
                      />
                      <Area
                        type="monotone"
                        dataKey="projected"
                        fill={CHART_COLORS.primary}
                        fillOpacity={0.3}
                        stroke={CHART_COLORS.primary}
                        strokeWidth={2}
                      />
                      <Line
                        type="monotone"
                        dataKey="cumulative"
                        stroke={CHART_COLORS.positive}
                        strokeWidth={2}
                        dot={false}
                      />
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
                    {results.risks.map((risk, idx) => (
                      <div 
                        key={idx}
                        className={cn(
                          "flex items-start gap-3 p-3 rounded-lg border",
                          risk.level === "critical" ? "bg-red-500/10 border-red-500/30" :
                          risk.level === "warning" ? "bg-amber-500/10 border-amber-500/30" :
                          "bg-blue-500/10 border-blue-500/30"
                        )}
                      >
                        {risk.level === "critical" ? (
                          <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                        ) : risk.level === "warning" ? (
                          <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                        ) : (
                          <Info className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                        )}
                        <span className="text-sm">{risk.text}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Saved Scenarios */}
            {savedScenarios.length > 0 && (
              <Card className="bg-card border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Save className="w-4 h-4 text-amber-400" />
                    <CardTitle className="text-sm">저장된 시나리오</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {savedScenarios.map((saved, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                        <span className="text-sm font-medium">{saved.name}</span>
                        <div className="flex items-center gap-4 text-xs">
                          <span className="text-muted-foreground">투자: ₩{saved.results.totalInvestment.toFixed(0)}M</span>
                          <span className={cn(
                            saved.results.expectedROI > 100 ? "text-green-400" : "text-amber-400"
                          )}>
                            ROI: {saved.results.expectedROI.toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    ))}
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
