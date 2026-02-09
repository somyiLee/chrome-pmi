"use client"

import { useState, useMemo } from "react"
import { PortalHeader } from "@/components/portal/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Line,
  ComposedChart,
  Cell,
  Pie,
  PieChart,
  ScatterChart,
  Scatter,
  ZAxis,
} from "recharts"
import {
  FlaskConical,
  Play,
  RotateCcw,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Download,
  Save,
  Store,
  Smartphone,
  Building2,
  ChevronRight,
  Zap,
  Target,
  DollarSign,
  Users,
  Info,
  Check,
  X,
  Lightbulb,
  Tag,
  ArrowRightLeft,
  ShoppingBag,
  MapPin,
  Navigation,
  Layers,
  Globe,
  Truck,
  Radio,
  Wifi,
} from "lucide-react"

// Palantir-style colors for charts
const CHART_COLORS = {
  primary: "#22d3ee",
  secondary: "#a3a3a3",
  positive: "#4ade80",
  warning: "#facc15",
  negative: "#f87171",
  purple: "#c084fc",
  grid: "#333333",
  axis: "#737373",
  f2f: "#22d3ee",
  o2o: "#4ade80",
  b2b: "#facc15",
}

type RevenueStream = "overall" | "f2f" | "o2o" | "b2b" | "asp" | "location" | "o2o-region"

interface StreamParams {
  f2f: {
    storeExpansion: number[]
    priceAdjustment: number[]
    capacityInvestment: number[]
    premiumConversion: number[]
  }
  o2o: {
    marketingSpend: number[]
    appInvestment: number[]
    subscriptionPush: number[]
    deliveryExpansion: number[]
  }
  b2b: {
    salesTeam: number[]
    priceDiscount: number[]
    serviceExpansion: number[]
    retentionProgram: number[]
  }
}

interface ScenarioResult {
  metric: string
  baseline: number
  projected: number
  unit: string
  impact: "positive" | "negative" | "neutral"
  stream?: RevenueStream
}

interface RiskWarning {
  severity: "critical" | "warning" | "info"
  title: string
  description: string
  stream: RevenueStream
}

export default function SimulationLabPage() {
  const [activeStream, setActiveStream] = useState<RevenueStream>("overall")
  const [isRunning, setIsRunning] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)

  // F2F Parameters
  const [f2fStoreExpansion, setF2fStoreExpansion] = useState([50])
  const [f2fPriceAdjustment, setF2fPriceAdjustment] = useState([0])
  const [f2fCapacityInvestment, setF2fCapacityInvestment] = useState([100])
  const [f2fPremiumConversion, setF2fPremiumConversion] = useState([20])

  // O2O Parameters
  const [o2oMarketingSpend, setO2oMarketingSpend] = useState([120])
  const [o2oAppInvestment, setO2oAppInvestment] = useState([200])
  const [o2oSubscriptionPush, setO2oSubscriptionPush] = useState([30])
  const [o2oDeliveryExpansion, setO2oDeliveryExpansion] = useState([15])

  // B2B Parameters
  const [b2bSalesTeam, setB2bSalesTeam] = useState([5])
  const [b2bPriceDiscount, setB2bPriceDiscount] = useState([0])
  const [b2bServiceExpansion, setB2bServiceExpansion] = useState([2])
  const [b2bRetentionProgram, setB2bRetentionProgram] = useState([50])

  // ASP Parameters
  // Service mix (percentage share of each service type)
  const [aspStandardMix, setAspStandardMix] = useState([55]) // 일반세탁 비중
  const [aspDryCleanMix, setAspDryCleanMix] = useState([25]) // 드라이클리닝 비중
  const [aspPremiumMix, setAspPremiumMix] = useState([12]) // 프리미엄 비중
  const [aspSpecialMix, setAspSpecialMix] = useState([8]) // 특수세탁 비중
  // Price levers
  const [aspBasePrice, setAspBasePrice] = useState([0]) // 기본 단가 조정 (%)
  const [aspPremiumMarkup, setAspPremiumMarkup] = useState([35]) // 프리미엄 서비스 마크업 (%)
  const [aspBundleDiscount, setAspBundleDiscount] = useState([10]) // 번들 할인율 (%)
  const [aspSeasonalSurcharge, setAspSeasonalSurcharge] = useState([5]) // 성수기 할증 (%)
  // Demand elasticity
  const [aspElasticity, setAspElasticity] = useState([-1.2]) // 가격 탄력성 계수

  // Location Parameters
  const [locSelectedRegion, setLocSelectedRegion] = useState(0) // Selected candidate region index
  const [locPopulationWeight, setLocPopulationWeight] = useState([30]) // 인구밀도 가중치
  const [locIncomeWeight, setLocIncomeWeight] = useState([25]) // 소득수준 가중치
  const [locCompetitionWeight, setLocCompetitionWeight] = useState([20]) // 경쟁 강도 (역방향)
  const [locAccessWeight, setLocAccessWeight] = useState([15]) // 교통 접근성 가중치
  const [locRentWeight, setLocRentWeight] = useState([10]) // 임대료 가중치
  const [locInvestmentBudget, setLocInvestmentBudget] = useState([500]) // 투자 예산 (₩M)
  const [locStoreSize, setLocStoreSize] = useState([45]) // 점포 규모 (평)
  const [locPremiumRatio, setLocPremiumRatio] = useState([25]) // 프리미엄 서비스 비중

  // O2O Regional Expansion Parameters
  const [o2oRegSelectedZone, setO2oRegSelectedZone] = useState(0) // 선택된 확장 권역
  const [o2oRegDeliveryRadius, setO2oRegDeliveryRadius] = useState([5]) // 배달 반경 (km)
  const [o2oRegPartnerDensity, setO2oRegPartnerDensity] = useState([60]) // 파트너 세탁소 밀도 (%)
  const [o2oRegMarketingIntensity, setO2oRegMarketingIntensity] = useState([50]) // 마케팅 강도 (%)
  const [o2oRegPricingStrategy, setO2oRegPricingStrategy] = useState([0]) // 가격전략: -10(침투) ~ +10(프리미엄)
  const [o2oRegLogisticsInvest, setO2oRegLogisticsInvest] = useState([150]) // 물류 인프라 투자 (₩M)
  const [o2oRegAppLocalization, setO2oRegAppLocalization] = useState([70]) // 앱 지역화 수준 (%)
  const [o2oRegSubsidyBudget, setO2oRegSubsidyBudget] = useState([80]) // 초기 보조금/쿠폰 예산 (₩M)

  // Cross-stream synergies
  const [enableSynergies, setEnableSynergies] = useState(true)

  const calculateF2FResults = useMemo(() => {
    const storeImpact = f2fStoreExpansion[0] * 0.018
    const priceImpact = f2fPriceAdjustment[0] * 0.6
    const capacityImpact = f2fCapacityInvestment[0] * 0.003
    const premiumImpact = f2fPremiumConversion[0] * 0.15

    return {
      revenue: {
        baseline: 7.9,
        projected: 7.9 * (1 + (storeImpact + priceImpact + premiumImpact) / 100),
      },
      stores: {
        baseline: 1203,
        projected: 1203 + f2fStoreExpansion[0],
      },
      margin: {
        baseline: 44.2,
        projected: 44.2 + f2fPriceAdjustment[0] * 0.4 + f2fPremiumConversion[0] * 0.08 - f2fCapacityInvestment[0] * 0.01,
      },
      capacity: {
        baseline: 81.2,
        projected: Math.min(98, 81.2 + f2fStoreExpansion[0] * 0.08 - f2fCapacityInvestment[0] * 0.12),
      },
      sssg: {
        baseline: 3.8,
        projected: 3.8 + f2fPremiumConversion[0] * 0.05 + f2fPriceAdjustment[0] * 0.1,
      },
    }
  }, [f2fStoreExpansion, f2fPriceAdjustment, f2fCapacityInvestment, f2fPremiumConversion])

  const calculateO2OResults = useMemo(() => {
    const marketingImpact = (o2oMarketingSpend[0] - 100) * 0.15
    const appImpact = o2oAppInvestment[0] * 0.02
    const subImpact = o2oSubscriptionPush[0] * 0.25
    const deliveryImpact = o2oDeliveryExpansion[0] * 0.08

    return {
      revenue: {
        baseline: 3.2,
        projected: 3.2 * (1 + (marketingImpact + appImpact + subImpact) / 100),
      },
      users: {
        baseline: 312,
        projected: 312 * (1 + marketingImpact * 0.8 / 100),
      },
      retention: {
        baseline: 71.2,
        projected: 71.2 + o2oAppInvestment[0] * 0.015 + o2oSubscriptionPush[0] * 0.1,
      },
      cac: {
        baseline: 8500,
        projected: 8500 * (1 - o2oAppInvestment[0] * 0.0008 + o2oMarketingSpend[0] * 0.001),
      },
      ltv: {
        baseline: 142000,
        projected: 142000 * (1 + o2oSubscriptionPush[0] * 0.008 + o2oAppInvestment[0] * 0.0003),
      },
      subscriptionRate: {
        baseline: 18,
        projected: 18 + o2oSubscriptionPush[0] * 0.3,
      },
    }
  }, [o2oMarketingSpend, o2oAppInvestment, o2oSubscriptionPush, o2oDeliveryExpansion])

  const calculateB2BResults = useMemo(() => {
    const salesImpact = b2bSalesTeam[0] * 3.5
    const discountImpact = b2bPriceDiscount[0] * -0.8
    const serviceImpact = b2bServiceExpansion[0] * 2.5
    const retentionImpact = b2bRetentionProgram[0] * 0.06

    return {
      revenue: {
        baseline: 1.7,
        projected: 1.7 * (1 + (salesImpact + discountImpact + serviceImpact) / 100),
      },
      accounts: {
        baseline: 284,
        projected: 284 + b2bSalesTeam[0] * 4 + b2bServiceExpansion[0] * 3,
      },
      retention: {
        baseline: 92,
        projected: Math.min(98, 92 + b2bRetentionProgram[0] * 0.08 - b2bPriceDiscount[0] * -0.1),
      },
      avgContract: {
        baseline: 6.2,
        projected: 6.2 * (1 + b2bServiceExpansion[0] * 0.03 - b2bPriceDiscount[0] * 0.01),
      },
      pipeline: {
        baseline: 420,
        projected: 420 + b2bSalesTeam[0] * 35 + b2bServiceExpansion[0] * 20,
      },
      churn: {
        baseline: 2.1,
        projected: Math.max(0.5, 2.1 - b2bRetentionProgram[0] * 0.015),
      },
    }
  }, [b2bSalesTeam, b2bPriceDiscount, b2bServiceExpansion, b2bRetentionProgram])

  // ASP (Average Selling Price) simulation engine
  const calculateASPResults = useMemo(() => {
    // Baseline ASP per service type (원)
    const basePrices = {
      standard: 5200,  // 일반세탁
      dryClean: 12800,  // 드라이클리닝
      premium: 24500,   // 프리미엄 의류케어
      special: 38000,   // 특수세탁 (가죽, 모피 등)
    }

    // Apply base price adjustment
    const priceAdj = 1 + aspBasePrice[0] / 100
    const adjustedPrices = {
      standard: basePrices.standard * priceAdj,
      dryClean: basePrices.dryClean * priceAdj,
      premium: basePrices.premium * priceAdj * (1 + aspPremiumMarkup[0] / 100),
      special: basePrices.special * priceAdj,
    }

    // Baseline volumes (monthly transactions per service)
    const baseVolumes = {
      standard: 185000,
      dryClean: 82000,
      premium: 28000,
      special: 15000,
    }

    // Price elasticity effect on volume
    const priceChangePercent = aspBasePrice[0]
    const volumeChange = 1 + (priceChangePercent * aspElasticity[0]) / 100
    
    // Mix shift effect on volume (premium mix increase reduces standard)
    const standardShare = aspStandardMix[0] / 100
    const dryCleanShare = aspDryCleanMix[0] / 100
    const premiumShare = aspPremiumMix[0] / 100
    const specialShare = aspSpecialMix[0] / 100

    const projectedVolumes = {
      standard: baseVolumes.standard * (standardShare / 0.55) * volumeChange,
      dryClean: baseVolumes.dryClean * (dryCleanShare / 0.25) * volumeChange * 0.97,
      premium: baseVolumes.premium * (premiumShare / 0.12) * (volumeChange * 0.85), // Premium less elastic
      special: baseVolumes.special * (specialShare / 0.08) * (volumeChange * 0.9),
    }

    // Bundle discount effect
    const bundlePenetration = 0.35 // 35% of customers take bundles
    const bundleDiscountFactor = 1 - (aspBundleDiscount[0] / 100) * bundlePenetration
    const bundleVolumeBoost = 1 + (aspBundleDiscount[0] / 100) * 0.8 // Volume uplift from bundling

    // Seasonal surcharge effect (applied to ~30% of year)
    const seasonalFactor = 1 + (aspSeasonalSurcharge[0] / 100) * 0.3

    // Calculate weighted ASP
    const totalBaseVolume = Object.values(baseVolumes).reduce((a, b) => a + b, 0)
    const baseASP = Object.entries(basePrices).reduce((sum, [key, price]) => {
      return sum + price * (baseVolumes[key as keyof typeof baseVolumes] / totalBaseVolume)
    }, 0)

    const totalProjectedVolume = Object.values(projectedVolumes).reduce((a, b) => a + b, 0) * bundleVolumeBoost
    const projectedASP = Object.entries(adjustedPrices).reduce((sum, [key, price]) => {
      return sum + price * (projectedVolumes[key as keyof typeof projectedVolumes] / (totalProjectedVolume / bundleVolumeBoost))
    }, 0) * bundleDiscountFactor * seasonalFactor

    // Revenue calculation
    const baseRevenue = baseASP * totalBaseVolume / 1_000_000_000 // in B
    const projectedRevenue = projectedASP * totalProjectedVolume / 1_000_000_000

    // Margin impact
    const baseMargin = 42.3
    const premiumMarginLift = (premiumShare - 0.12) * 80 // Premium has higher margin
    const discountMarginDrag = aspBundleDiscount[0] * 0.15
    const priceMarginLift = aspBasePrice[0] * 0.6
    const projectedMargin = baseMargin + premiumMarginLift + priceMarginLift - discountMarginDrag

    // Service mix data for chart
    const serviceMixData = [
      { name: "일반세탁", baseline: 55, projected: aspStandardMix[0], basePrice: basePrices.standard, newPrice: Math.round(adjustedPrices.standard), color: CHART_COLORS.primary },
      { name: "드라이클리닝", baseline: 25, projected: aspDryCleanMix[0], basePrice: basePrices.dryClean, newPrice: Math.round(adjustedPrices.dryClean), color: CHART_COLORS.o2o },
      { name: "프리미엄", baseline: 12, projected: aspPremiumMix[0], basePrice: basePrices.premium, newPrice: Math.round(adjustedPrices.premium), color: CHART_COLORS.purple },
      { name: "특수세탁", baseline: 8, projected: aspSpecialMix[0], basePrice: basePrices.special, newPrice: Math.round(adjustedPrices.special), color: CHART_COLORS.b2b },
    ]

    // Monthly ASP trend projection
    const aspTrendData = Array.from({ length: 12 }, (_, i) => {
      const monthIndex = i + 1
      const rampUp = Math.min(1, monthIndex / 3) // 3-month ramp-up
      const seasonalMultiplier = 1 + Math.sin((monthIndex - 1) * Math.PI / 6) * (aspSeasonalSurcharge[0] / 100) * 0.5
      const monthlyASP = baseASP + (projectedASP - baseASP) * rampUp * seasonalMultiplier
      const monthlyVolume = (totalBaseVolume + (totalProjectedVolume - totalBaseVolume) * rampUp) / 12
      return {
        month: `${monthIndex}월`,
        baselineASP: Math.round(baseASP),
        projectedASP: Math.round(monthlyASP),
        volume: Math.round(monthlyVolume),
        baseVolume: Math.round(totalBaseVolume / 12),
        revenue: (monthlyASP * monthlyVolume) / 1_000_000_000,
        baseRevenue: (baseASP * totalBaseVolume / 12) / 1_000_000_000,
      }
    })

    // Price waterfall data
    const waterfallData = [
      { name: "현재 ASP", value: Math.round(baseASP), fill: CHART_COLORS.secondary, cumulative: Math.round(baseASP) },
      { name: "기본단가 조정", value: Math.round(baseASP * (aspBasePrice[0] / 100)), fill: aspBasePrice[0] >= 0 ? CHART_COLORS.positive : CHART_COLORS.negative, cumulative: 0 },
      { name: "믹스 변화", value: Math.round((projectedASP / (priceAdj * bundleDiscountFactor * seasonalFactor) - baseASP)), fill: CHART_COLORS.primary, cumulative: 0 },
      { name: "프리미엄 마크업", value: Math.round(projectedASP * (aspPremiumMarkup[0] - 35) / 100 * premiumShare * 0.3), fill: CHART_COLORS.purple, cumulative: 0 },
      { name: "번들 할인", value: -Math.round(baseASP * (aspBundleDiscount[0] / 100) * bundlePenetration), fill: CHART_COLORS.negative, cumulative: 0 },
      { name: "성수기 할증", value: Math.round(baseASP * (aspSeasonalSurcharge[0] / 100) * 0.3), fill: CHART_COLORS.warning, cumulative: 0 },
    ]
    // Calculate cumulative for waterfall
    let running = waterfallData[0].value
    for (let i = 1; i < waterfallData.length; i++) {
      running += waterfallData[i].value
      waterfallData[i].cumulative = running
    }
    waterfallData.push({ name: "신규 ASP", value: Math.round(projectedASP), fill: CHART_COLORS.primary, cumulative: Math.round(projectedASP) })

    // Elasticity curve data
    const elasticityCurve = Array.from({ length: 21 }, (_, i) => {
      const priceChange = (i - 10) * 2 // -20% to +20%
      const volumeImpact = priceChange * aspElasticity[0]
      const revenueImpact = ((1 + priceChange / 100) * (1 + volumeImpact / 100) - 1) * 100
      return {
        priceChange: `${priceChange > 0 ? '+' : ''}${priceChange}%`,
        priceChangeNum: priceChange,
        volumeImpact: +volumeImpact.toFixed(1),
        revenueImpact: +revenueImpact.toFixed(1),
        isCurrent: priceChange === aspBasePrice[0],
      }
    })

    return {
      baseASP: Math.round(baseASP),
      projectedASP: Math.round(projectedASP),
      aspChange: ((projectedASP - baseASP) / baseASP) * 100,
      baseRevenue,
      projectedRevenue,
      revenueChange: ((projectedRevenue - baseRevenue) / baseRevenue) * 100,
      totalBaseVolume,
      totalProjectedVolume: Math.round(totalProjectedVolume),
      volumeChange: ((totalProjectedVolume - totalBaseVolume) / totalBaseVolume) * 100,
      baseMargin,
      projectedMargin,
      serviceMixData,
      aspTrendData,
      waterfallData,
      elasticityCurve,
    }
  }, [aspStandardMix, aspDryCleanMix, aspPremiumMix, aspSpecialMix, aspBasePrice, aspPremiumMarkup, aspBundleDiscount, aspSeasonalSurcharge, aspElasticity])

  // Location (상권분석) simulation engine
  const calculateLocationResults = useMemo(() => {
    // Candidate regions with base characteristics
    const candidateRegions = [
      { id: 0, name: "강남 역삼", nameEn: "Gangnam Yeoksam", population: 92, income: 95, competition: 78, access: 96, rent: 88, existingStores: 8, population30k: 48.2, avgAge: 34.5, floatingPop: 185000 },
      { id: 1, name: "마포 홍대", nameEn: "Mapo Hongdae", population: 85, income: 72, competition: 82, access: 92, rent: 75, existingStores: 5, population30k: 38.5, avgAge: 28.3, floatingPop: 210000 },
      { id: 2, name: "성동 성수", nameEn: "Seongdong Seongsu", population: 78, income: 80, competition: 55, access: 85, rent: 68, existingStores: 3, population30k: 32.1, avgAge: 32.1, floatingPop: 120000 },
      { id: 3, name: "송파 잠실", nameEn: "Songpa Jamsil", population: 88, income: 88, competition: 72, access: 90, rent: 82, existingStores: 6, population30k: 45.3, avgAge: 36.2, floatingPop: 165000 },
      { id: 4, name: "영등포 여의도", nameEn: "Yeongdeungpo Yeouido", population: 70, income: 92, competition: 60, access: 94, rent: 85, existingStores: 4, population30k: 28.8, avgAge: 38.7, floatingPop: 142000 },
      { id: 5, name: "용산 이태원", nameEn: "Yongsan Itaewon", population: 65, income: 78, competition: 45, access: 82, rent: 72, existingStores: 2, population30k: 22.4, avgAge: 31.8, floatingPop: 98000 },
      { id: 6, name: "수원 광교", nameEn: "Suwon Gwanggyo", population: 82, income: 85, competition: 38, access: 78, rent: 55, existingStores: 2, population30k: 52.8, avgAge: 35.4, floatingPop: 85000 },
      { id: 7, name: "하남 미사", nameEn: "Hanam Misa", population: 75, income: 82, competition: 30, access: 72, rent: 48, existingStores: 1, population30k: 42.1, avgAge: 33.6, floatingPop: 65000 },
    ]

    // Calculate composite score per region based on user weights
    const totalWeight = locPopulationWeight[0] + locIncomeWeight[0] + locCompetitionWeight[0] + locAccessWeight[0] + locRentWeight[0]

    const scoredRegions = candidateRegions.map(region => {
      const popScore = (region.population / 100) * (locPopulationWeight[0] / totalWeight)
      const incScore = (region.income / 100) * (locIncomeWeight[0] / totalWeight)
      const compScore = ((100 - region.competition) / 100) * (locCompetitionWeight[0] / totalWeight) // Inverse: less competition = better
      const accScore = (region.access / 100) * (locAccessWeight[0] / totalWeight)
      const rentScore = ((100 - region.rent) / 100) * (locRentWeight[0] / totalWeight) // Inverse: lower rent = better

      const compositeScore = (popScore + incScore + compScore + accScore + rentScore) * 100

      // Revenue potential estimation
      const baseRevPerStore = 65 // ₩65M per store per month
      const incomeMultiplier = region.income / 80
      const popMultiplier = region.population / 75
      const competitionDrag = 1 - (region.competition / 100) * 0.3
      const sizeMultiplier = locStoreSize[0] / 40
      const premiumLift = 1 + (locPremiumRatio[0] / 100) * 0.4

      const monthlyRevenue = baseRevPerStore * incomeMultiplier * popMultiplier * competitionDrag * sizeMultiplier * premiumLift
      const annualRevenue = monthlyRevenue * 12

      // Cost structure
      const monthlyRent = (region.rent / 100) * 12 * (locStoreSize[0] / 30) // ₩M
      const setupCost = locInvestmentBudget[0] * (locStoreSize[0] / 45) * (1 + locPremiumRatio[0] / 200)
      const monthlyCost = monthlyRent + 18 + (locStoreSize[0] * 0.3) // rent + labor + operations

      // Profitability
      const monthlyProfit = monthlyRevenue - monthlyCost
      const annualProfit = monthlyProfit * 12
      const roi = (annualProfit / setupCost) * 100
      const breakEvenMonths = monthlyProfit > 0 ? Math.ceil(setupCost / monthlyProfit) : 999

      // Market saturation
      const maxStores = Math.floor(region.population30k / 5)
      const saturation = ((region.existingStores + 1) / maxStores) * 100

      return {
        ...region,
        compositeScore: +compositeScore.toFixed(1),
        monthlyRevenue: +monthlyRevenue.toFixed(1),
        annualRevenue: +annualRevenue.toFixed(1),
        setupCost: +setupCost.toFixed(0),
        monthlyCost: +monthlyCost.toFixed(1),
        monthlyProfit: +monthlyProfit.toFixed(1),
        annualProfit: +annualProfit.toFixed(1),
        roi: +roi.toFixed(1),
        breakEvenMonths,
        saturation: +saturation.toFixed(1),
        maxStores,
        radarData: [
          { dimension: "인구", value: region.population },
          { dimension: "소득", value: region.income },
          { dimension: "접근성", value: region.access },
          { dimension: "경쟁(역)", value: 100 - region.competition },
          { dimension: "임대(역)", value: 100 - region.rent },
        ],
      }
    }).sort((a, b) => b.compositeScore - a.compositeScore)

    // Selected region detail
    const selected = scoredRegions.find(r => r.id === locSelectedRegion) || scoredRegions[0]

    // Monthly revenue ramp-up projection for selected region
    const revenueRampUp = Array.from({ length: 24 }, (_, i) => {
      const month = i + 1
      const rampFactor = Math.min(1, month / 6) * (0.85 + Math.random() * 0.3) // 6-month ramp to steady state
      const seasonal = 1 + Math.sin((month - 1) * Math.PI / 6) * 0.08
      const revenue = selected.monthlyRevenue * rampFactor * seasonal
      const cost = selected.monthlyCost * (month <= 1 ? 1.2 : 1)
      const profit = revenue - cost
      return {
        month: `${month}M`,
        revenue: +revenue.toFixed(1),
        cost: +cost.toFixed(1),
        profit: +profit.toFixed(1),
        cumProfit: 0, // calculated below
      }
    })
    // Calculate cumulative profit
    let cumProfit = -selected.setupCost
    for (const item of revenueRampUp) {
      cumProfit += item.profit
      item.cumProfit = +cumProfit.toFixed(1)
    }

    // Scatter data for all regions (score vs revenue)
    const scatterData = scoredRegions.map(r => ({
      name: r.name,
      x: r.compositeScore,
      y: r.annualRevenue,
      z: r.roi,
      isSelected: r.id === locSelectedRegion,
    }))

    return {
      scoredRegions,
      selected,
      revenueRampUp,
      scatterData,
    }
  }, [locSelectedRegion, locPopulationWeight, locIncomeWeight, locCompetitionWeight, locAccessWeight, locRentWeight, locInvestmentBudget, locStoreSize, locPremiumRatio])

  // O2O Regional Expansion simulation engine
  const calculateO2ORegionResults = useMemo(() => {
    // Expansion zone candidates with O2O-specific attributes
    const expansionZones = [
      { id: 0, name: "서울 강남권", nameEn: "Seoul Gangnam", tier: "Tier 1", appPenetration: 42, smartphoneRate: 96, avgOrderValue: 28500, existingUsers: 85000, population20_49: 520000, competitorApps: 4, logisticsScore: 92, partnerCoverage: 78, deliveryInfra: 88, digitalLiteracy: 95 },
      { id: 1, name: "서울 강북권", nameEn: "Seoul Gangbuk", tier: "Tier 1", appPenetration: 35, smartphoneRate: 94, avgOrderValue: 22800, existingUsers: 62000, population20_49: 480000, competitorApps: 3, logisticsScore: 85, partnerCoverage: 65, deliveryInfra: 80, digitalLiteracy: 90 },
      { id: 2, name: "경기 남부", nameEn: "Gyeonggi South", tier: "Tier 2", appPenetration: 18, smartphoneRate: 91, avgOrderValue: 21200, existingUsers: 28000, population20_49: 850000, competitorApps: 2, logisticsScore: 68, partnerCoverage: 42, deliveryInfra: 60, digitalLiteracy: 85 },
      { id: 3, name: "경기 북부", nameEn: "Gyeonggi North", tier: "Tier 2", appPenetration: 12, smartphoneRate: 89, avgOrderValue: 19800, existingUsers: 15000, population20_49: 620000, competitorApps: 1, logisticsScore: 55, partnerCoverage: 30, deliveryInfra: 48, digitalLiteracy: 82 },
      { id: 4, name: "인천권", nameEn: "Incheon", tier: "Tier 2", appPenetration: 15, smartphoneRate: 90, avgOrderValue: 20500, existingUsers: 22000, population20_49: 440000, competitorApps: 2, logisticsScore: 62, partnerCoverage: 38, deliveryInfra: 55, digitalLiteracy: 83 },
      { id: 5, name: "대전/세종", nameEn: "Daejeon/Sejong", tier: "Tier 3", appPenetration: 8, smartphoneRate: 88, avgOrderValue: 18500, existingUsers: 8000, population20_49: 320000, competitorApps: 1, logisticsScore: 45, partnerCoverage: 22, deliveryInfra: 38, digitalLiteracy: 80 },
      { id: 6, name: "부산/경남", nameEn: "Busan/Gyeongnam", tier: "Tier 3", appPenetration: 6, smartphoneRate: 87, avgOrderValue: 19200, existingUsers: 5500, population20_49: 580000, competitorApps: 2, logisticsScore: 42, partnerCoverage: 18, deliveryInfra: 35, digitalLiteracy: 78 },
      { id: 7, name: "대구/경북", nameEn: "Daegu/Gyeongbuk", tier: "Tier 3", appPenetration: 5, smartphoneRate: 86, avgOrderValue: 18000, existingUsers: 3200, population20_49: 420000, competitorApps: 1, logisticsScore: 38, partnerCoverage: 15, deliveryInfra: 30, digitalLiteracy: 76 },
    ]

    const analysedZones = expansionZones.map(zone => {
      // Addressable market: population with smartphone × coverage area factor
      const radiusFactor = Math.min(2, o2oRegDeliveryRadius[0] / 3)
      const addressableMarket = zone.population20_49 * (zone.smartphoneRate / 100) * radiusFactor * 0.4

      // Acquisition potential (new users over 12 months)
      const marketingBoost = 1 + (o2oRegMarketingIntensity[0] - 50) / 100
      const subsidyBoost = 1 + (o2oRegSubsidyBudget[0] / 200) * 0.5
      const localizationBoost = o2oRegAppLocalization[0] / 70
      const competitionDrag = 1 - (zone.competitorApps / 10) * 0.25
      const acquisitionRate = 0.08 * marketingBoost * subsidyBoost * localizationBoost * competitionDrag
      const newUsers12m = Math.round(addressableMarket * acquisitionRate)

      // Retention modeling (monthly cohort retention curve)
      const baseRetention = 0.65 + (o2oRegAppLocalization[0] / 100) * 0.15 + (zone.digitalLiteracy / 100) * 0.05
      const retentionM3 = baseRetention * 0.85
      const retentionM6 = baseRetention * 0.72
      const retentionM12 = baseRetention * 0.58

      // Average order value with pricing strategy
      const pricingAdjust = 1 + o2oRegPricingStrategy[0] / 100
      const adjustedAOV = zone.avgOrderValue * pricingAdjust

      // Orders per retained user per month
      const ordersPerUser = 2.8 + (zone.avgOrderValue / 30000) * 0.5
      // Volume effect of pricing
      const volumeElasticity = 1 + (o2oRegPricingStrategy[0] * -0.8) / 100

      // Revenue projections (monthly)
      const totalActiveUsersM12 = zone.existingUsers + newUsers12m * retentionM12
      const monthlyRevenueM12 = totalActiveUsersM12 * ordersPerUser * volumeElasticity * adjustedAOV / 1_000_000
      const annualRevenue = monthlyRevenueM12 * 12

      // Cost model
      const partnerBuildCost = (100 - zone.partnerCoverage) * (o2oRegPartnerDensity[0] / 100) * 2.5 // ₩M
      const logisticsSetupCost = o2oRegLogisticsInvest[0] * (1 - zone.logisticsScore / 200)
      const marketingCost = o2oRegMarketingIntensity[0] * 1.5 * (zone.tier === "Tier 1" ? 1.5 : zone.tier === "Tier 2" ? 1.2 : 1)
      const subsidyCost = o2oRegSubsidyBudget[0]
      const totalInvestment = partnerBuildCost + logisticsSetupCost + marketingCost + subsidyCost
      const monthlyOpex = (zone.partnerCoverage / 100 * o2oRegPartnerDensity[0] / 100 * 15) + (o2oRegDeliveryRadius[0] * 3) + 12

      // Profitability
      const monthlyGrossProfit = monthlyRevenueM12 * 0.38 - monthlyOpex
      const annualGrossProfit = monthlyGrossProfit * 12
      const roi = totalInvestment > 0 ? (annualGrossProfit / totalInvestment) * 100 : 0
      const breakEvenMonths = monthlyGrossProfit > 0 ? Math.ceil(totalInvestment / monthlyGrossProfit) : 999

      // CAC & LTV
      const cac = newUsers12m > 0 ? ((marketingCost + subsidyCost) * 1_000_000 / newUsers12m) : 0
      const avgLifetimeMonths = 18 * retentionM12
      const ltv = avgLifetimeMonths * ordersPerUser * adjustedAOV * 0.38

      // Coverage score
      const deliveryCoverage = Math.min(100, zone.partnerCoverage * (o2oRegPartnerDensity[0] / 100) * 1.5 + o2oRegDeliveryRadius[0] * 3)

      // Expansion priority score (composite)
      const priorityScore = (
        (addressableMarket / 300000) * 25 +
        (1 - zone.competitorApps / 5) * 20 +
        (zone.digitalLiteracy / 100) * 15 +
        (roi > 0 ? Math.min(roi, 50) / 50 * 25 : 0) +
        ((100 - zone.appPenetration) / 100) * 15
      )

      return {
        ...zone,
        addressableMarket: Math.round(addressableMarket),
        newUsers12m,
        retentionM3: +(retentionM3 * 100).toFixed(1),
        retentionM6: +(retentionM6 * 100).toFixed(1),
        retentionM12: +(retentionM12 * 100).toFixed(1),
        totalActiveUsersM12: Math.round(totalActiveUsersM12),
        adjustedAOV: Math.round(adjustedAOV),
        monthlyRevenue: +monthlyRevenueM12.toFixed(1),
        annualRevenue: +annualRevenue.toFixed(0),
        totalInvestment: +totalInvestment.toFixed(0),
        monthlyOpex: +monthlyOpex.toFixed(1),
        monthlyGrossProfit: +monthlyGrossProfit.toFixed(1),
        annualGrossProfit: +annualGrossProfit.toFixed(0),
        roi: +roi.toFixed(1),
        breakEvenMonths,
        cac: Math.round(cac),
        ltv: Math.round(ltv),
        ltvCacRatio: cac > 0 ? +(ltv / cac).toFixed(1) : 0,
        deliveryCoverage: +deliveryCoverage.toFixed(0),
        priorityScore: +priorityScore.toFixed(1),
        radarData: [
          { dim: "Market Size", val: Math.min(100, addressableMarket / 3000) },
          { dim: "Digital Ready", val: zone.digitalLiteracy },
          { dim: "Low Compete", val: (1 - zone.competitorApps / 5) * 100 },
          { dim: "Infra Ready", val: zone.deliveryInfra },
          { dim: "Growth Room", val: 100 - zone.appPenetration },
        ],
      }
    }).sort((a, b) => b.priorityScore - a.priorityScore)

    const selected = analysedZones.find(z => z.id === o2oRegSelectedZone) || analysedZones[0]

    // 12-month user growth curve for selected zone
    const userGrowthCurve = Array.from({ length: 12 }, (_, i) => {
      const month = i + 1
      const ramp = Math.min(1, month / 4) // 4-month ramp-up
      const seasonal = 1 + Math.sin((month * Math.PI) / 6) * 0.06
      const newUsersThisMonth = Math.round(selected.newUsers12m / 12 * ramp * seasonal)
      const retFactor = Math.max(0.45, 1 - month * 0.04)
      const activeUsers = selected.existingUsers + Math.round(selected.newUsers12m * ramp * retFactor)
      const revenue = activeUsers * 2.8 * selected.adjustedAOV / 1_000_000
      const opex = selected.monthlyOpex * (month <= 2 ? 1.3 : 1)
      const grossProfit = revenue * 0.38 - opex

      return {
        month: `${month}M`,
        newUsers: newUsersThisMonth,
        activeUsers,
        revenue: +revenue.toFixed(1),
        opex: +opex.toFixed(1),
        grossProfit: +grossProfit.toFixed(1),
      }
    })

    // Funnel data for selected zone
    const funnelData = [
      { stage: "Addressable Market", value: selected.addressableMarket, fill: CHART_COLORS.secondary },
      { stage: "App Download", value: Math.round(selected.addressableMarket * 0.25), fill: CHART_COLORS.primary },
      { stage: "First Order", value: Math.round(selected.addressableMarket * 0.12), fill: CHART_COLORS.o2o },
      { stage: "Repeat (M3)", value: Math.round(selected.addressableMarket * 0.12 * selected.retentionM3 / 100), fill: CHART_COLORS.warning },
      { stage: "Retained (M12)", value: Math.round(selected.addressableMarket * 0.12 * selected.retentionM12 / 100), fill: CHART_COLORS.positive },
    ]

    // Tier comparison aggregation
    const tierSummary = ["Tier 1", "Tier 2", "Tier 3"].map(tier => {
      const zones = analysedZones.filter(z => z.tier === tier)
      return {
        tier,
        zones: zones.length,
        totalNewUsers: zones.reduce((s, z) => s + z.newUsers12m, 0),
        avgROI: zones.length > 0 ? +(zones.reduce((s, z) => s + z.roi, 0) / zones.length).toFixed(1) : 0,
        totalRevenue: zones.reduce((s, z) => s + z.annualRevenue, 0),
        avgLtvCac: zones.length > 0 ? +(zones.reduce((s, z) => s + z.ltvCacRatio, 0) / zones.length).toFixed(1) : 0,
      }
    })

    return {
      analysedZones,
      selected,
      userGrowthCurve,
      funnelData,
      tierSummary,
    }
  }, [o2oRegSelectedZone, o2oRegDeliveryRadius, o2oRegPartnerDensity, o2oRegMarketingIntensity, o2oRegPricingStrategy, o2oRegLogisticsInvest, o2oRegAppLocalization, o2oRegSubsidyBudget])

  const calculateOverallResults = useMemo(() => {
    const f2f = calculateF2FResults
    const o2o = calculateO2OResults
    const b2b = calculateB2BResults

    const synergyMultiplier = enableSynergies ? 1.03 : 1

    const totalBaseline = f2f.revenue.baseline + o2o.revenue.baseline + b2b.revenue.baseline
    const totalProjected = (f2f.revenue.projected + o2o.revenue.projected + b2b.revenue.projected) * synergyMultiplier

    const avgMargin = (f2f.margin.projected * f2f.revenue.projected + 38.5 * o2o.revenue.projected + 35.8 * b2b.revenue.projected) / totalProjected

    return {
      totalRevenue: { baseline: totalBaseline, projected: totalProjected },
      grossMargin: { baseline: 42.3, projected: avgMargin },
      f2fShare: { baseline: 62, projected: (f2f.revenue.projected / totalProjected) * 100 },
      o2oShare: { baseline: 25, projected: (o2o.revenue.projected / totalProjected) * 100 },
      b2bShare: { baseline: 13, projected: (b2b.revenue.projected / totalProjected) * 100 },
    }
  }, [calculateF2FResults, calculateO2OResults, calculateB2BResults, enableSynergies])

  const generateWarnings = useMemo((): RiskWarning[] => {
    const warnings: RiskWarning[] = []

    // F2F Warnings
    if (f2fStoreExpansion[0] > 100 && f2fCapacityInvestment[0] < 150) {
      warnings.push({
        severity: "critical",
        title: "F2F Capacity Risk",
        description: "High store expansion without adequate capacity investment may cause service quality issues.",
        stream: "f2f",
      })
    }
    if (calculateF2FResults.capacity.projected > 92) {
      warnings.push({
        severity: "warning",
        title: "F2F Capacity Utilization High",
        description: `Projected capacity at ${calculateF2FResults.capacity.projected.toFixed(1)}%. Consider additional equipment investment.`,
        stream: "f2f",
      })
    }

    // O2O Warnings
    if (o2oMarketingSpend[0] > 150 && o2oAppInvestment[0] < 150) {
      warnings.push({
        severity: "warning",
        title: "O2O Marketing vs Product Imbalance",
        description: "High marketing spend without app investment may lead to poor user experience and high churn.",
        stream: "o2o",
      })
    }
    if (calculateO2OResults.cac.projected > 10000) {
      warnings.push({
        severity: "warning",
        title: "O2O CAC Rising",
        description: "Customer acquisition cost exceeding ₩10K threshold. Review marketing efficiency.",
        stream: "o2o",
      })
    }

    // B2B Warnings
    if (b2bPriceDiscount[0] > 10) {
      warnings.push({
        severity: "warning",
        title: "B2B Margin Pressure",
        description: "Aggressive discounting may impact profitability. Consider value-add services instead.",
        stream: "b2b",
      })
    }
    if (calculateB2BResults.churn.projected > 2.5) {
      warnings.push({
        severity: "critical",
        title: "B2B Churn Risk",
        description: "Projected churn rate exceeds threshold. Strengthen retention programs.",
        stream: "b2b",
      })
    }

    // ASP Warnings
    const mixTotal = aspStandardMix[0] + aspDryCleanMix[0] + aspPremiumMix[0] + aspSpecialMix[0]
    if (mixTotal !== 100) {
      warnings.push({
        severity: "critical",
        title: "Service Mix Imbalance",
        description: `Service mix totals ${mixTotal}% (should be 100%). Adjust proportions.`,
        stream: "asp",
      })
    }
    if (aspBasePrice[0] > 8) {
      warnings.push({
        severity: "warning",
        title: "Aggressive Price Increase",
        description: `${aspBasePrice[0]}% base price increase may trigger significant demand loss (elasticity: ${aspElasticity[0].toFixed(1)}).`,
        stream: "asp",
      })
    }
    if (aspBundleDiscount[0] > 18) {
      warnings.push({
        severity: "warning",
        title: "Deep Bundle Discounting",
        description: "High bundle discounts may erode margin. Consider value-add approach instead.",
        stream: "asp",
      })
    }
    if (aspPremiumMix[0] > 22 && aspPremiumMarkup[0] > 45) {
      warnings.push({
        severity: "info",
        title: "Premium Saturation Risk",
        description: "High premium mix with high markup may limit addressable market size.",
        stream: "asp",
      })
    }

    // Location Warnings
    if (calculateLocationResults.selected.saturation > 70) {
      warnings.push({
        severity: "critical",
        title: "Market Saturation Risk",
        description: `${calculateLocationResults.selected.name} saturation at ${calculateLocationResults.selected.saturation.toFixed(0)}%. Limited growth potential.`,
        stream: "location",
      })
    }
    if (calculateLocationResults.selected.breakEvenMonths > 18) {
      warnings.push({
        severity: "warning",
        title: "Long Payback Period",
        description: `Break-even projected at ${calculateLocationResults.selected.breakEvenMonths} months. Consider optimizing investment or store size.`,
        stream: "location",
      })
    }
    if (calculateLocationResults.selected.roi < 15) {
      warnings.push({
        severity: "warning",
        title: "Low ROI",
        description: `Projected ROI of ${calculateLocationResults.selected.roi.toFixed(1)}% is below 15% threshold. Evaluate alternative regions.`,
        stream: "location",
      })
    }
    if (locStoreSize[0] > 55 && calculateLocationResults.selected.rent > 75) {
      warnings.push({
        severity: "info",
        title: "High Rent Area + Large Store",
        description: "Consider a smaller format store to manage rental costs in this premium area.",
        stream: "location",
      })
    }

    // O2O Regional Expansion Warnings
    if (calculateO2ORegionResults.selected.ltvCacRatio < 3) {
      warnings.push({
        severity: "critical",
        title: "Poor Unit Economics",
        description: `LTV/CAC ratio at ${calculateO2ORegionResults.selected.ltvCacRatio}x (target: 3x+). Reduce acquisition cost or improve retention.`,
        stream: "o2o-region",
      })
    }
    if (calculateO2ORegionResults.selected.deliveryCoverage < 40) {
      warnings.push({
        severity: "warning",
        title: "Low Delivery Coverage",
        description: `Only ${calculateO2ORegionResults.selected.deliveryCoverage}% coverage in ${calculateO2ORegionResults.selected.name}. Increase partner density or radius.`,
        stream: "o2o-region",
      })
    }
    if (o2oRegPricingStrategy[0] < -5 && o2oRegSubsidyBudget[0] > 100) {
      warnings.push({
        severity: "warning",
        title: "Double Discounting Risk",
        description: "Penetration pricing combined with high subsidies may create unsustainable unit economics.",
        stream: "o2o-region",
      })
    }
    if (calculateO2ORegionResults.selected.breakEvenMonths > 15) {
      warnings.push({
        severity: "info",
        title: "Extended Break-even",
        description: `${calculateO2ORegionResults.selected.name}: BEP at ${calculateO2ORegionResults.selected.breakEvenMonths} months. Consider phased rollout.`,
        stream: "o2o-region",
      })
    }

    // Cross-stream
    if (!enableSynergies) {
      warnings.push({
        severity: "info",
        title: "Synergies Disabled",
        description: "Cross-stream synergy benefits are not included in projections.",
        stream: "overall",
      })
    }

    return warnings
  }, [f2fStoreExpansion, f2fCapacityInvestment, o2oMarketingSpend, o2oAppInvestment, b2bPriceDiscount, calculateF2FResults, calculateO2OResults, calculateB2BResults, enableSynergies, aspStandardMix, aspDryCleanMix, aspPremiumMix, aspSpecialMix, aspBasePrice, aspPremiumMarkup, aspBundleDiscount, aspElasticity])

  const projectionData = useMemo(() => {
    const f2f = calculateF2FResults
    const o2o = calculateO2OResults
    const b2b = calculateB2BResults

    return Array.from({ length: 12 }, (_, i) => {
      const monthFactor = 1 + i * 0.02
      const synergyFactor = enableSynergies ? 1 + i * 0.002 : 1

      return {
        month: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"][i],
        baseline: 12.8 + i * 0.1,
        projected: ((f2f.revenue.projected + o2o.revenue.projected + b2b.revenue.projected) * monthFactor * synergyFactor) / (1 + i * 0.015),
        f2f: f2f.revenue.projected * monthFactor / (1 + i * 0.008),
        o2o: o2o.revenue.projected * monthFactor * (1 + i * 0.015),
        b2b: b2b.revenue.projected * monthFactor / (1 + i * 0.005),
      }
    })
  }, [calculateF2FResults, calculateO2OResults, calculateB2BResults, enableSynergies])

  const radarData = useMemo(() => [
    { metric: "Revenue Growth", f2f: ((calculateF2FResults.revenue.projected - 7.9) / 7.9) * 100, o2o: ((calculateO2OResults.revenue.projected - 3.2) / 3.2) * 100, b2b: ((calculateB2BResults.revenue.projected - 1.7) / 1.7) * 100 },
    { metric: "Margin", f2f: calculateF2FResults.margin.projected, o2o: 38.5, b2b: 35.8 },
    { metric: "Retention", f2f: 76.3, o2o: calculateO2OResults.retention.projected, b2b: calculateB2BResults.retention.projected },
    { metric: "Growth Potential", f2f: 65 + f2fPremiumConversion[0] * 0.5, o2o: 85 + o2oSubscriptionPush[0] * 0.3, b2b: 55 + b2bServiceExpansion[0] * 5 },
    { metric: "Risk Score", f2f: Math.max(20, 50 - f2fCapacityInvestment[0] * 0.2), o2o: Math.max(25, 40 - o2oAppInvestment[0] * 0.05), b2b: Math.max(30, 60 - b2bRetentionProgram[0] * 0.4) },
  ], [calculateF2FResults, calculateO2OResults, calculateB2BResults, f2fPremiumConversion, f2fCapacityInvestment, o2oSubscriptionPush, o2oAppInvestment, b2bServiceExpansion, b2bRetentionProgram])

  const handleReset = () => {
    setF2fStoreExpansion([50])
    setF2fPriceAdjustment([0])
    setF2fCapacityInvestment([100])
    setF2fPremiumConversion([20])
    setO2oMarketingSpend([120])
    setO2oAppInvestment([200])
    setO2oSubscriptionPush([30])
    setO2oDeliveryExpansion([15])
    setB2bSalesTeam([5])
    setB2bPriceDiscount([0])
    setB2bServiceExpansion([2])
    setB2bRetentionProgram([50])
    setAspStandardMix([55])
    setAspDryCleanMix([25])
    setAspPremiumMix([12])
    setAspSpecialMix([8])
    setAspBasePrice([0])
    setAspPremiumMarkup([35])
    setAspBundleDiscount([10])
    setAspSeasonalSurcharge([5])
    setAspElasticity([-1.2])
    setLocSelectedRegion(0)
    setLocPopulationWeight([30])
    setLocIncomeWeight([25])
    setLocCompetitionWeight([20])
    setLocAccessWeight([15])
    setLocRentWeight([10])
    setLocInvestmentBudget([500])
    setLocStoreSize([45])
    setLocPremiumRatio([25])
    setO2oRegSelectedZone(0)
    setO2oRegDeliveryRadius([5])
    setO2oRegPartnerDensity([60])
    setO2oRegMarketingIntensity([50])
    setO2oRegPricingStrategy([0])
    setO2oRegLogisticsInvest([150])
    setO2oRegAppLocalization([70])
    setO2oRegSubsidyBudget([80])
  }

  const handleRunSimulation = () => {
    setIsRunning(true)
    setTimeout(() => setIsRunning(false), 1500)
  }

  const renderMetricCard = (label: string, baseline: number, projected: number, unit: string, decimals: number = 1, invertImpact: boolean = false) => {
    const change = ((projected - baseline) / baseline) * 100
    const isPositive = invertImpact ? change < 0 : change > 0
    
    return (
      <div className="p-3 rounded-md border border-border bg-secondary/20">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">{label}</p>
        <div className="flex items-end gap-2">
          <span className="text-lg font-semibold font-mono">{projected.toFixed(decimals)}{unit}</span>
          <span className={cn("text-xs flex items-center mb-0.5", isPositive ? "text-[var(--color-positive)]" : "text-[var(--color-negative)]")}>
            {isPositive ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
            {change > 0 ? "+" : ""}{change.toFixed(1)}%
          </span>
        </div>
        <p className="text-[10px] text-muted-foreground mt-1">Baseline: {baseline.toFixed(decimals)}{unit}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <PortalHeader title="Simulation Lab" subtitle="Revenue stream scenario modeling and decision support" />

      <div className="p-6 space-y-6">
        {/* Stream Selector */}
        <div className="flex items-center justify-between">
          <Tabs value={activeStream} onValueChange={(v) => setActiveStream(v as RevenueStream)} className="w-auto">
            <TabsList className="bg-secondary/50">
              <TabsTrigger value="overall" className="text-xs gap-2">
                <Target className="w-3 h-3" /> Overall
              </TabsTrigger>
              <TabsTrigger value="f2f" className="text-xs gap-2">
                <Store className="w-3 h-3" /> F2F
              </TabsTrigger>
              <TabsTrigger value="o2o" className="text-xs gap-2">
                <Smartphone className="w-3 h-3" /> O2O
              </TabsTrigger>
              <TabsTrigger value="b2b" className="text-xs gap-2">
                <Building2 className="w-3 h-3" /> B2B
              </TabsTrigger>
              <TabsTrigger value="asp" className="text-xs gap-2">
                <Tag className="w-3 h-3" /> ASP
              </TabsTrigger>
              <TabsTrigger value="location" className="text-xs gap-2">
                <MapPin className="w-3 h-3" /> Location
              </TabsTrigger>
              <TabsTrigger value="o2o-region" className="text-xs gap-2">
                <Globe className="w-3 h-3" /> O2O Region
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch checked={showAdvanced} onCheckedChange={setShowAdvanced} />
              <Label className="text-xs text-muted-foreground">Advanced Mode</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={enableSynergies} onCheckedChange={setEnableSynergies} />
              <Label className="text-xs text-muted-foreground">Cross-Stream Synergies</Label>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Parameters Panel */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-accent" />
                <CardTitle className="text-sm font-medium">
                  {activeStream === "overall" ? "Global Parameters" : 
                   activeStream === "f2f" ? "F2F Franchise Parameters" :
                   activeStream === "o2o" ? "O2O Digital Parameters" : 
                   activeStream === "asp" ? "ASP Pricing Parameters" : 
                   activeStream === "location" ? "Location Analysis Parameters" : 
                   activeStream === "o2o-region" ? "O2O Regional Expansion Parameters" : "B2B Corporate Parameters"}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-5">
              {/* F2F Parameters */}
              {(activeStream === "overall" || activeStream === "f2f") && (
                <div className={cn("space-y-4", activeStream === "overall" && "pb-4 border-b border-border")}>
                  {activeStream === "overall" && (
                    <div className="flex items-center gap-2 mb-2">
                      <Store className="w-3 h-3 text-cyan-400" />
                      <span className="text-xs font-medium text-cyan-400">F2F Franchise</span>
                    </div>
                  )}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-muted-foreground">Store Expansion</Label>
                      <span className="text-xs font-mono">{f2fStoreExpansion[0]} stores</span>
                    </div>
                    <Slider value={f2fStoreExpansion} onValueChange={setF2fStoreExpansion} min={0} max={200} step={10} />
                  </div>
                  {(activeStream === "f2f" || showAdvanced) && (
                    <>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Price Adjustment</Label>
                          <span className="text-xs font-mono">{f2fPriceAdjustment[0] > 0 ? "+" : ""}{f2fPriceAdjustment[0]}%</span>
                        </div>
                        <Slider value={f2fPriceAdjustment} onValueChange={setF2fPriceAdjustment} min={-15} max={15} step={1} />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Capacity Investment</Label>
                          <span className="text-xs font-mono">₩{f2fCapacityInvestment[0]}M</span>
                        </div>
                        <Slider value={f2fCapacityInvestment} onValueChange={setF2fCapacityInvestment} min={0} max={500} step={50} />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Premium Conversion</Label>
                          <span className="text-xs font-mono">{f2fPremiumConversion[0]}%</span>
                        </div>
                        <Slider value={f2fPremiumConversion} onValueChange={setF2fPremiumConversion} min={0} max={50} step={5} />
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* O2O Parameters */}
              {(activeStream === "overall" || activeStream === "o2o") && (
                <div className={cn("space-y-4", activeStream === "overall" && "pb-4 border-b border-border")}>
                  {activeStream === "overall" && (
                    <div className="flex items-center gap-2 mb-2">
                      <Smartphone className="w-3 h-3 text-green-400" />
                      <span className="text-xs font-medium text-green-400">O2O Digital</span>
                    </div>
                  )}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-muted-foreground">Marketing Spend</Label>
                      <span className="text-xs font-mono">{o2oMarketingSpend[0]}%</span>
                    </div>
                    <Slider value={o2oMarketingSpend} onValueChange={setO2oMarketingSpend} min={50} max={200} step={10} />
                  </div>
                  {(activeStream === "o2o" || showAdvanced) && (
                    <>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">App Investment</Label>
                          <span className="text-xs font-mono">₩{o2oAppInvestment[0]}M</span>
                        </div>
                        <Slider value={o2oAppInvestment} onValueChange={setO2oAppInvestment} min={0} max={500} step={50} />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Subscription Push</Label>
                          <span className="text-xs font-mono">{o2oSubscriptionPush[0]}%</span>
                        </div>
                        <Slider value={o2oSubscriptionPush} onValueChange={setO2oSubscriptionPush} min={0} max={50} step={5} />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Delivery Expansion</Label>
                          <span className="text-xs font-mono">{o2oDeliveryExpansion[0]} regions</span>
                        </div>
                        <Slider value={o2oDeliveryExpansion} onValueChange={setO2oDeliveryExpansion} min={0} max={30} step={3} />
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* B2B Parameters */}
              {(activeStream === "overall" || activeStream === "b2b") && (
                <div className="space-y-4">
                  {activeStream === "overall" && (
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="w-3 h-3 text-amber-400" />
                      <span className="text-xs font-medium text-amber-400">B2B Corporate</span>
                    </div>
                  )}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-muted-foreground">Sales Team Expansion</Label>
                      <span className="text-xs font-mono">+{b2bSalesTeam[0]} reps</span>
                    </div>
                    <Slider value={b2bSalesTeam} onValueChange={setB2bSalesTeam} min={0} max={20} step={1} />
                  </div>
                  {(activeStream === "b2b" || showAdvanced) && (
                    <>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Price Discount</Label>
                          <span className="text-xs font-mono">{b2bPriceDiscount[0]}%</span>
                        </div>
                        <Slider value={b2bPriceDiscount} onValueChange={setB2bPriceDiscount} min={0} max={20} step={2} />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Service Expansion</Label>
                          <span className="text-xs font-mono">{b2bServiceExpansion[0]} segments</span>
                        </div>
                        <Slider value={b2bServiceExpansion} onValueChange={setB2bServiceExpansion} min={0} max={5} step={1} />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Retention Program</Label>
                          <span className="text-xs font-mono">₩{b2bRetentionProgram[0]}M</span>
                        </div>
                        <Slider value={b2bRetentionProgram} onValueChange={setB2bRetentionProgram} min={0} max={200} step={25} />
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* ASP Parameters */}
              {activeStream === "asp" && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Tag className="w-3 h-3 text-purple-400" />
                    <span className="text-xs font-medium text-purple-400">Service Mix (%)</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-muted-foreground">Standard Laundry</Label>
                      <span className="text-xs font-mono">{aspStandardMix[0]}%</span>
                    </div>
                    <Slider value={aspStandardMix} onValueChange={setAspStandardMix} min={30} max={70} step={1} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-muted-foreground">Dry Cleaning</Label>
                      <span className="text-xs font-mono">{aspDryCleanMix[0]}%</span>
                    </div>
                    <Slider value={aspDryCleanMix} onValueChange={setAspDryCleanMix} min={10} max={40} step={1} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-muted-foreground">Premium Care</Label>
                      <span className="text-xs font-mono">{aspPremiumMix[0]}%</span>
                    </div>
                    <Slider value={aspPremiumMix} onValueChange={setAspPremiumMix} min={3} max={30} step={1} />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-muted-foreground">Special Care</Label>
                      <span className="text-xs font-mono">{aspSpecialMix[0]}%</span>
                    </div>
                    <Slider value={aspSpecialMix} onValueChange={setAspSpecialMix} min={2} max={20} step={1} />
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <DollarSign className="w-3 h-3 text-cyan-400" />
                      <span className="text-xs font-medium text-cyan-400">Price Levers</span>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Base Price Adjustment</Label>
                          <span className="text-xs font-mono">{aspBasePrice[0] > 0 ? "+" : ""}{aspBasePrice[0]}%</span>
                        </div>
                        <Slider value={aspBasePrice} onValueChange={setAspBasePrice} min={-15} max={15} step={1} />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Premium Markup</Label>
                          <span className="text-xs font-mono">{aspPremiumMarkup[0]}%</span>
                        </div>
                        <Slider value={aspPremiumMarkup} onValueChange={setAspPremiumMarkup} min={15} max={60} step={5} />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Bundle Discount</Label>
                          <span className="text-xs font-mono">{aspBundleDiscount[0]}%</span>
                        </div>
                        <Slider value={aspBundleDiscount} onValueChange={setAspBundleDiscount} min={0} max={25} step={1} />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Seasonal Surcharge</Label>
                          <span className="text-xs font-mono">{aspSeasonalSurcharge[0]}%</span>
                        </div>
                        <Slider value={aspSeasonalSurcharge} onValueChange={setAspSeasonalSurcharge} min={0} max={15} step={1} />
                      </div>
                    </div>
                  </div>

                  {showAdvanced && (
                    <div className="pt-3 border-t border-border">
                      <div className="flex items-center gap-2 mb-3">
                        <ArrowRightLeft className="w-3 h-3 text-amber-400" />
                        <span className="text-xs font-medium text-amber-400">Demand Elasticity</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Elasticity Coefficient</Label>
                          <span className="text-xs font-mono">{aspElasticity[0].toFixed(1)}</span>
                        </div>
                        <Slider value={aspElasticity} onValueChange={setAspElasticity} min={-2.5} max={-0.3} step={0.1} />
                        <p className="text-[10px] text-muted-foreground">
                          {Math.abs(aspElasticity[0]) > 1.5 ? "Highly elastic: price increases strongly reduce demand" :
                           Math.abs(aspElasticity[0]) > 1.0 ? "Moderately elastic: balanced price-volume tradeoff" :
                           "Inelastic: pricing power is strong, volume less affected"}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Location Parameters */}
              {activeStream === "location" && (
                <div className="space-y-4">
                  {/* Candidate Region Selector */}
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-3 h-3 text-emerald-400" />
                    <span className="text-xs font-medium text-emerald-400">Candidate Region</span>
                  </div>
                  <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
                    {calculateLocationResults.scoredRegions.map((region, idx) => (
                      <button
                        key={region.id}
                        onClick={() => setLocSelectedRegion(region.id)}
                        className={cn(
                          "w-full flex items-center justify-between p-2 rounded-md border text-left transition-all text-xs",
                          locSelectedRegion === region.id
                            ? "border-emerald-500/50 bg-emerald-500/10"
                            : "border-border hover:bg-secondary/50"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <span className={cn("font-mono text-[10px] w-5 text-center rounded-sm py-0.5",
                            idx === 0 ? "bg-emerald-500/20 text-emerald-400" :
                            idx <= 2 ? "bg-cyan-500/20 text-cyan-400" : "bg-secondary text-muted-foreground"
                          )}>{idx + 1}</span>
                          <span className={cn("font-medium", locSelectedRegion === region.id ? "text-emerald-400" : "text-foreground")}>
                            {region.name}
                          </span>
                        </div>
                        <span className="font-mono text-muted-foreground">{region.compositeScore}pt</span>
                      </button>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <Layers className="w-3 h-3 text-cyan-400" />
                      <span className="text-xs font-medium text-cyan-400">Scoring Weights</span>
                    </div>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Population Density</Label>
                          <span className="text-xs font-mono">{locPopulationWeight[0]}</span>
                        </div>
                        <Slider value={locPopulationWeight} onValueChange={setLocPopulationWeight} min={5} max={50} step={5} />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Income Level</Label>
                          <span className="text-xs font-mono">{locIncomeWeight[0]}</span>
                        </div>
                        <Slider value={locIncomeWeight} onValueChange={setLocIncomeWeight} min={5} max={50} step={5} />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Competition (inverse)</Label>
                          <span className="text-xs font-mono">{locCompetitionWeight[0]}</span>
                        </div>
                        <Slider value={locCompetitionWeight} onValueChange={setLocCompetitionWeight} min={5} max={50} step={5} />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Transit Access</Label>
                          <span className="text-xs font-mono">{locAccessWeight[0]}</span>
                        </div>
                        <Slider value={locAccessWeight} onValueChange={setLocAccessWeight} min={5} max={50} step={5} />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Rent Cost (inverse)</Label>
                          <span className="text-xs font-mono">{locRentWeight[0]}</span>
                        </div>
                        <Slider value={locRentWeight} onValueChange={setLocRentWeight} min={5} max={50} step={5} />
                      </div>
                    </div>
                  </div>

                  {showAdvanced && (
                    <div className="pt-3 border-t border-border">
                      <div className="flex items-center gap-2 mb-3">
                        <Store className="w-3 h-3 text-amber-400" />
                        <span className="text-xs font-medium text-amber-400">Store Configuration</span>
                      </div>
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <Label className="text-xs text-muted-foreground">Investment Budget</Label>
                            <span className="text-xs font-mono">{locInvestmentBudget[0]}M</span>
                          </div>
                          <Slider value={locInvestmentBudget} onValueChange={setLocInvestmentBudget} min={200} max={1000} step={50} />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <Label className="text-xs text-muted-foreground">Store Size</Label>
                            <span className="text-xs font-mono">{locStoreSize[0]}pyeong</span>
                          </div>
                          <Slider value={locStoreSize} onValueChange={setLocStoreSize} min={20} max={80} step={5} />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <Label className="text-xs text-muted-foreground">Premium Service Ratio</Label>
                            <span className="text-xs font-mono">{locPremiumRatio[0]}%</span>
                          </div>
                          <Slider value={locPremiumRatio} onValueChange={setLocPremiumRatio} min={10} max={50} step={5} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* O2O Regional Expansion Parameters */}
              {activeStream === "o2o-region" && (
                <div className="space-y-4">
                  {/* Zone Selector */}
                  <div className="flex items-center gap-2 mb-1">
                    <Globe className="w-3 h-3 text-green-400" />
                    <span className="text-xs font-medium text-green-400">Expansion Zone</span>
                  </div>
                  <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
                    {calculateO2ORegionResults.analysedZones.map((zone, idx) => (
                      <button
                        key={zone.id}
                        onClick={() => setO2oRegSelectedZone(zone.id)}
                        className={cn(
                          "w-full flex items-center justify-between p-2 rounded-md border text-left transition-all text-xs",
                          o2oRegSelectedZone === zone.id
                            ? "border-green-500/50 bg-green-500/10"
                            : "border-border hover:bg-secondary/50"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <span className={cn("font-mono text-[10px] w-5 text-center rounded-sm py-0.5",
                            idx === 0 ? "bg-green-500/20 text-green-400" :
                            idx <= 2 ? "bg-cyan-500/20 text-cyan-400" : "bg-secondary text-muted-foreground"
                          )}>{idx + 1}</span>
                          <div>
                            <span className={cn("font-medium", o2oRegSelectedZone === zone.id ? "text-green-400" : "text-foreground")}>
                              {zone.name}
                            </span>
                            <span className="text-[10px] text-muted-foreground ml-1.5">{zone.tier}</span>
                          </div>
                        </div>
                        <span className="font-mono text-muted-foreground">{zone.priorityScore}pt</span>
                      </button>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <Truck className="w-3 h-3 text-cyan-400" />
                      <span className="text-xs font-medium text-cyan-400">Delivery & Coverage</span>
                    </div>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Delivery Radius</Label>
                          <span className="text-xs font-mono">{o2oRegDeliveryRadius[0]}km</span>
                        </div>
                        <Slider value={o2oRegDeliveryRadius} onValueChange={setO2oRegDeliveryRadius} min={2} max={15} step={1} />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Partner Density</Label>
                          <span className="text-xs font-mono">{o2oRegPartnerDensity[0]}%</span>
                        </div>
                        <Slider value={o2oRegPartnerDensity} onValueChange={setO2oRegPartnerDensity} min={20} max={100} step={10} />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Logistics Investment</Label>
                          <span className="text-xs font-mono">{o2oRegLogisticsInvest[0]}M</span>
                        </div>
                        <Slider value={o2oRegLogisticsInvest} onValueChange={setO2oRegLogisticsInvest} min={50} max={400} step={25} />
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <Radio className="w-3 h-3 text-amber-400" />
                      <span className="text-xs font-medium text-amber-400">Growth Levers</span>
                    </div>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Marketing Intensity</Label>
                          <span className="text-xs font-mono">{o2oRegMarketingIntensity[0]}%</span>
                        </div>
                        <Slider value={o2oRegMarketingIntensity} onValueChange={setO2oRegMarketingIntensity} min={10} max={100} step={5} />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Pricing Strategy</Label>
                          <span className="text-xs font-mono">{o2oRegPricingStrategy[0] > 0 ? "+" : ""}{o2oRegPricingStrategy[0]}%</span>
                        </div>
                        <Slider value={o2oRegPricingStrategy} onValueChange={setO2oRegPricingStrategy} min={-10} max={10} step={1} />
                        <p className="text-[10px] text-muted-foreground">
                          {o2oRegPricingStrategy[0] < -3 ? "Penetration pricing" : o2oRegPricingStrategy[0] > 3 ? "Premium pricing" : "Market-rate pricing"}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <Label className="text-xs text-muted-foreground">Subsidy/Coupon Budget</Label>
                          <span className="text-xs font-mono">{o2oRegSubsidyBudget[0]}M</span>
                        </div>
                        <Slider value={o2oRegSubsidyBudget} onValueChange={setO2oRegSubsidyBudget} min={20} max={200} step={10} />
                      </div>
                    </div>
                  </div>

                  {showAdvanced && (
                    <div className="pt-3 border-t border-border">
                      <div className="flex items-center gap-2 mb-3">
                        <Wifi className="w-3 h-3 text-purple-400" />
                        <span className="text-xs font-medium text-purple-400">App & UX</span>
                      </div>
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <Label className="text-xs text-muted-foreground">App Localization Level</Label>
                            <span className="text-xs font-mono">{o2oRegAppLocalization[0]}%</span>
                          </div>
                          <Slider value={o2oRegAppLocalization} onValueChange={setO2oRegAppLocalization} min={30} max={100} step={5} />
                          <p className="text-[10px] text-muted-foreground">
                            {o2oRegAppLocalization[0] >= 85 ? "Full localization: local content, partner branding, area-specific promos" :
                             o2oRegAppLocalization[0] >= 60 ? "Standard: regional pricing, local partner listing" :
                             "Basic: generic experience, limited local content"}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-4">
                <Button onClick={handleRunSimulation} className="flex-1" disabled={isRunning}>
                  <Play className="w-4 h-4 mr-2" />
                  {isRunning ? "Running..." : "Run Simulation"}
                </Button>
                <Button variant="outline" size="icon" onClick={handleReset}>
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Panel */}
          <Card className="bg-card border-border lg:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-sm font-medium">Projected Outcomes</CardTitle>
                  <CardDescription className="text-xs">12-month impact forecast</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm"><Save className="w-3 h-3 mr-2" />Save</Button>
                  <Button variant="outline" size="sm"><Download className="w-3 h-3 mr-2" />Export</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Stream-specific Results */}
              {activeStream === "overall" && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {renderMetricCard("Total Revenue", calculateOverallResults.totalRevenue.baseline, calculateOverallResults.totalRevenue.projected, "₩B")}
                  {renderMetricCard("Gross Margin", calculateOverallResults.grossMargin.baseline, calculateOverallResults.grossMargin.projected, "%")}
                  {renderMetricCard("F2F Share", calculateOverallResults.f2fShare.baseline, calculateOverallResults.f2fShare.projected, "%")}
                  {renderMetricCard("O2O Share", calculateOverallResults.o2oShare.baseline, calculateOverallResults.o2oShare.projected, "%")}
                  {renderMetricCard("B2B Share", calculateOverallResults.b2bShare.baseline, calculateOverallResults.b2bShare.projected, "%")}
                </div>
              )}

              {activeStream === "f2f" && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {renderMetricCard("Revenue", calculateF2FResults.revenue.baseline, calculateF2FResults.revenue.projected, "₩B")}
                  {renderMetricCard("Active Stores", calculateF2FResults.stores.baseline, calculateF2FResults.stores.projected, "", 0)}
                  {renderMetricCard("Gross Margin", calculateF2FResults.margin.baseline, calculateF2FResults.margin.projected, "%")}
                  {renderMetricCard("Capacity Util.", calculateF2FResults.capacity.baseline, calculateF2FResults.capacity.projected, "%")}
                  {renderMetricCard("SSSG", calculateF2FResults.sssg.baseline, calculateF2FResults.sssg.projected, "%")}
                </div>
              )}

              {activeStream === "o2o" && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {renderMetricCard("Revenue", calculateO2OResults.revenue.baseline, calculateO2OResults.revenue.projected, "₩B")}
                  {renderMetricCard("Active Users", calculateO2OResults.users.baseline, calculateO2OResults.users.projected, "K", 0)}
                  {renderMetricCard("Retention", calculateO2OResults.retention.baseline, calculateO2OResults.retention.projected, "%")}
                  {renderMetricCard("CAC", calculateO2OResults.cac.baseline, calculateO2OResults.cac.projected, "₩", 0, true)}
                  {renderMetricCard("LTV", calculateO2OResults.ltv.baseline / 1000, calculateO2OResults.ltv.projected / 1000, "K₩", 0)}
                  {renderMetricCard("Subscription %", calculateO2OResults.subscriptionRate.baseline, calculateO2OResults.subscriptionRate.projected, "%")}
                </div>
              )}

              {activeStream === "b2b" && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {renderMetricCard("Revenue", calculateB2BResults.revenue.baseline, calculateB2BResults.revenue.projected, "₩B")}
                  {renderMetricCard("Accounts", calculateB2BResults.accounts.baseline, calculateB2BResults.accounts.projected, "", 0)}
                  {renderMetricCard("Retention", calculateB2BResults.retention.baseline, calculateB2BResults.retention.projected, "%")}
                  {renderMetricCard("Avg Contract", calculateB2BResults.avgContract.baseline, calculateB2BResults.avgContract.projected, "₩M")}
                  {renderMetricCard("Pipeline", calculateB2BResults.pipeline.baseline, calculateB2BResults.pipeline.projected, "₩M", 0)}
                  {renderMetricCard("Churn Rate", calculateB2BResults.churn.baseline, calculateB2BResults.churn.projected, "%", 2, true)}
                </div>
              )}

              {activeStream === "asp" && (
                <>
                  {/* ASP KPI Cards */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {renderMetricCard("ASP (평균단가)", calculateASPResults.baseASP, calculateASPResults.projectedASP, "원", 0)}
                    {renderMetricCard("Total Revenue", +calculateASPResults.baseRevenue.toFixed(2), +calculateASPResults.projectedRevenue.toFixed(2), "₩B")}
                    {renderMetricCard("Monthly Volume", calculateASPResults.totalBaseVolume / 1000, calculateASPResults.totalProjectedVolume / 1000, "K", 0)}
                    {renderMetricCard("Gross Margin", calculateASPResults.baseMargin, calculateASPResults.projectedMargin, "%")}
                    <div className="p-3 rounded-md border border-border bg-secondary/20">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Mix Total</p>
                      <div className="flex items-end gap-2">
                        <span className={cn("text-lg font-semibold font-mono", 
                          aspStandardMix[0] + aspDryCleanMix[0] + aspPremiumMix[0] + aspSpecialMix[0] === 100 
                            ? "text-[var(--color-positive)]" : "text-[var(--color-negative)]"
                        )}>
                          {aspStandardMix[0] + aspDryCleanMix[0] + aspPremiumMix[0] + aspSpecialMix[0]}%
                        </span>
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-1">
                        {aspStandardMix[0] + aspDryCleanMix[0] + aspPremiumMix[0] + aspSpecialMix[0] === 100 ? "Balanced" : "Adjust mix to total 100%"}
                      </p>
                    </div>
                    <div className="p-3 rounded-md border border-border bg-secondary/20">
                      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Premium Share</p>
                      <div className="flex items-end gap-2">
                        <span className="text-lg font-semibold font-mono">{aspPremiumMix[0] + aspSpecialMix[0]}%</span>
                        <span className={cn("text-xs flex items-center mb-0.5", aspPremiumMix[0] + aspSpecialMix[0] > 20 ? "text-[var(--color-positive)]" : "text-muted-foreground")}>
                          {aspPremiumMix[0] + aspSpecialMix[0] > 20 ? <TrendingUp className="w-3 h-3 mr-0.5" /> : null}
                          Baseline: 20%
                        </span>
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-1">Premium + Special</p>
                    </div>
                  </div>

                  {/* Service Mix Comparison Chart */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Service Price Comparison */}
                    <div>
                      <h4 className="text-xs font-medium text-muted-foreground mb-3">Service Price by Type</h4>
                      <div className="h-[180px] w-full overflow-hidden">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={calculateASPResults.serviceMixData} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} horizontal={false} />
                            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `₩${(v/1000).toFixed(0)}K`} />
                            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} width={65} />
                            <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "11px", color: "#e5e5e5" }} formatter={(value: number) => `₩${value.toLocaleString()}`} />
                            <Bar dataKey="basePrice" name="Current" fill={CHART_COLORS.secondary} radius={[0, 2, 2, 0]} barSize={8} />
                            <Bar dataKey="newPrice" name="Projected" radius={[0, 2, 2, 0]} barSize={8}>
                              {calculateASPResults.serviceMixData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Bar>
                            <Legend wrapperStyle={{ fontSize: "10px" }} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* ASP Waterfall */}
                    <div>
                      <h4 className="text-xs font-medium text-muted-foreground mb-3">ASP Waterfall Analysis</h4>
                      <div className="h-[180px] w-full overflow-hidden">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={calculateASPResults.waterfallData} margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 8 }} angle={-30} textAnchor="end" height={40} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `₩${(v/1000).toFixed(0)}K`} />
                            <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "11px", color: "#e5e5e5" }} formatter={(value: number) => `₩${Math.abs(value).toLocaleString()}`} />
                            <Bar dataKey="value" radius={[2, 2, 0, 0]} barSize={24}>
                              {calculateASPResults.waterfallData.map((entry, index) => (
                                <Cell key={`wf-${index}`} fill={entry.fill} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeStream === "location" && (() => {
                const sel = calculateLocationResults.selected
                return (
                  <>
                    {/* Selected Region KPIs */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <MapPin className="w-4 h-4 text-emerald-400" />
                        <h3 className="text-sm font-medium">{sel.name} <span className="text-muted-foreground font-normal">({sel.nameEn})</span></h3>
                        <Badge variant="outline" className="ml-auto text-[10px]">Score: {sel.compositeScore}pt</Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div className="p-3 rounded-md border border-border bg-secondary/20">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Monthly Revenue</p>
                          <span className="text-lg font-semibold font-mono">{sel.monthlyRevenue.toFixed(0)}M</span>
                          <p className="text-[10px] text-muted-foreground mt-1">Annual: {sel.annualRevenue.toFixed(0)}M</p>
                        </div>
                        <div className="p-3 rounded-md border border-border bg-secondary/20">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Setup Cost</p>
                          <span className="text-lg font-semibold font-mono">{sel.setupCost}M</span>
                          <p className="text-[10px] text-muted-foreground mt-1">Budget: {locInvestmentBudget[0]}M</p>
                        </div>
                        <div className="p-3 rounded-md border border-border bg-secondary/20">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">ROI</p>
                          <span className={cn("text-lg font-semibold font-mono", sel.roi > 20 ? "text-[var(--color-positive)]" : sel.roi > 10 ? "text-[var(--color-warning)]" : "text-[var(--color-negative)]")}>
                            {sel.roi.toFixed(1)}%
                          </span>
                          <p className="text-[10px] text-muted-foreground mt-1">Break-even: {sel.breakEvenMonths}mo</p>
                        </div>
                        <div className="p-3 rounded-md border border-border bg-secondary/20">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Saturation</p>
                          <span className={cn("text-lg font-semibold font-mono", sel.saturation < 50 ? "text-[var(--color-positive)]" : sel.saturation < 75 ? "text-[var(--color-warning)]" : "text-[var(--color-negative)]")}>
                            {sel.saturation.toFixed(0)}%
                          </span>
                          <p className="text-[10px] text-muted-foreground mt-1">Stores: {sel.existingStores}/{sel.maxStores}</p>
                        </div>
                      </div>
                    </div>

                    {/* Charts Row 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Region Comparison Scatter */}
                      <div>
                        <h4 className="text-xs font-medium text-muted-foreground mb-3">Score vs Annual Revenue</h4>
                        <div className="h-[200px] w-full overflow-hidden">
                          <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                              <XAxis dataKey="x" name="Score" type="number" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} label={{ value: "Composite Score", position: "insideBottom", offset: -5, fill: CHART_COLORS.axis, fontSize: 9 }} />
                              <YAxis dataKey="y" name="Revenue" type="number" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `${v}M`} />
                              <ZAxis dataKey="z" range={[50, 300]} name="ROI" />
                              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "11px", color: "#e5e5e5" }} formatter={(value: number, name: string) => name === "Revenue" ? `${value.toFixed(0)}M` : name === "ROI" ? `${value.toFixed(1)}%` : `${value.toFixed(1)}`} />
                              <Scatter data={calculateLocationResults.scatterData} fill={CHART_COLORS.primary}>
                                {calculateLocationResults.scatterData.map((entry, index) => (
                                  <Cell key={`sc-${index}`} fill={entry.isSelected ? "#10b981" : CHART_COLORS.primary} stroke={entry.isSelected ? "#fff" : "none"} strokeWidth={entry.isSelected ? 2 : 0} />
                                ))}
                              </Scatter>
                            </ScatterChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Selected Region Radar */}
                      <div>
                        <h4 className="text-xs font-medium text-muted-foreground mb-3">{sel.name} Trade Area Profile</h4>
                        <div className="h-[200px] w-full overflow-hidden">
                          <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={sel.radarData}>
                              <PolarGrid stroke={CHART_COLORS.grid} />
                              <PolarAngleAxis dataKey="dimension" tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                              <PolarRadiusAxis tick={{ fill: CHART_COLORS.axis, fontSize: 8 }} domain={[0, 100]} />
                              <Radar dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.25} strokeWidth={2} />
                            </RadarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>

                    {/* Revenue Ramp-up & Cumulative Profit */}
                    <div>
                      <h4 className="text-xs font-medium text-muted-foreground mb-3">24-Month Revenue Ramp-up & Cumulative Profit</h4>
                      <div className="h-[200px] w-full overflow-hidden">
                        <ResponsiveContainer width="100%" height="100%">
                          <ComposedChart data={calculateLocationResults.revenueRampUp} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                              <linearGradient id="colorLocRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 8 }} interval={2} />
                            <YAxis yAxisId="monthly" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `${v}M`} />
                            <YAxis yAxisId="cum" orientation="right" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `${v}M`} />
                            <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "11px", color: "#e5e5e5" }} formatter={(value: number) => `${value.toFixed(1)}M`} />
                            <ReferenceLine yAxisId="cum" y={0} stroke={CHART_COLORS.axis} strokeDasharray="3 3" />
                            <Area yAxisId="monthly" type="monotone" dataKey="revenue" name="Monthly Revenue" stroke="#10b981" strokeWidth={1.5} fill="url(#colorLocRevenue)" />
                            <Bar yAxisId="monthly" dataKey="cost" name="Monthly Cost" fill={CHART_COLORS.negative} fillOpacity={0.3} barSize={6} />
                            <Line yAxisId="cum" type="monotone" dataKey="cumProfit" name="Cumulative Profit" stroke={CHART_COLORS.warning} strokeWidth={2} dot={false} />
                            <Legend wrapperStyle={{ fontSize: "10px" }} />
                          </ComposedChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    {/* Region Ranking Table */}
                    <div>
                      <h4 className="text-xs font-medium text-muted-foreground mb-3">All Candidates Ranking</h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                          <thead>
                            <tr className="border-b border-border">
                              <th className="text-left py-2 px-2 text-muted-foreground font-medium">#</th>
                              <th className="text-left py-2 px-2 text-muted-foreground font-medium">Region</th>
                              <th className="text-right py-2 px-2 text-muted-foreground font-medium">Score</th>
                              <th className="text-right py-2 px-2 text-muted-foreground font-medium">Revenue/yr</th>
                              <th className="text-right py-2 px-2 text-muted-foreground font-medium">ROI</th>
                              <th className="text-right py-2 px-2 text-muted-foreground font-medium">BEP</th>
                              <th className="text-right py-2 px-2 text-muted-foreground font-medium">Saturation</th>
                            </tr>
                          </thead>
                          <tbody>
                            {calculateLocationResults.scoredRegions.map((r, idx) => (
                              <tr
                                key={r.id}
                                onClick={() => setLocSelectedRegion(r.id)}
                                className={cn(
                                  "border-b border-border/50 cursor-pointer transition-colors",
                                  locSelectedRegion === r.id ? "bg-emerald-500/10" : "hover:bg-secondary/30"
                                )}
                              >
                                <td className="py-2 px-2">
                                  <span className={cn("font-mono",
                                    idx === 0 ? "text-emerald-400" : idx <= 2 ? "text-cyan-400" : "text-muted-foreground"
                                  )}>{idx + 1}</span>
                                </td>
                                <td className="py-2 px-2 font-medium">{r.name}</td>
                                <td className="py-2 px-2 text-right font-mono">{r.compositeScore}</td>
                                <td className="py-2 px-2 text-right font-mono">{r.annualRevenue.toFixed(0)}M</td>
                                <td className={cn("py-2 px-2 text-right font-mono", r.roi > 20 ? "text-[var(--color-positive)]" : r.roi > 10 ? "text-[var(--color-warning)]" : "text-[var(--color-negative)]")}>
                                  {r.roi.toFixed(1)}%
                                </td>
                                <td className="py-2 px-2 text-right font-mono">{r.breakEvenMonths}mo</td>
                                <td className={cn("py-2 px-2 text-right font-mono", r.saturation < 50 ? "text-[var(--color-positive)]" : r.saturation < 75 ? "text-[var(--color-warning)]" : "text-[var(--color-negative)]")}>
                                  {r.saturation.toFixed(0)}%
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </>
                )
              })()}

              {activeStream === "o2o-region" && (() => {
                const sel = calculateO2ORegionResults.selected
                return (
                  <>
                    {/* Selected Zone KPIs */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Globe className="w-4 h-4 text-green-400" />
                        <h3 className="text-sm font-medium">{sel.name} <span className="text-muted-foreground font-normal">({sel.nameEn})</span></h3>
                        <Badge variant="outline" className={cn("ml-auto text-[10px]",
                          sel.tier === "Tier 1" ? "border-green-500/50 text-green-400" :
                          sel.tier === "Tier 2" ? "border-cyan-500/50 text-cyan-400" : "border-amber-500/50 text-amber-400"
                        )}>{sel.tier}</Badge>
                        <Badge variant="outline" className="text-[10px]">Priority: {sel.priorityScore}pt</Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div className="p-3 rounded-md border border-border bg-secondary/20">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">New Users (12M)</p>
                          <span className="text-lg font-semibold font-mono">{(sel.newUsers12m / 1000).toFixed(1)}K</span>
                          <p className="text-[10px] text-muted-foreground mt-1">Active M12: {(sel.totalActiveUsersM12 / 1000).toFixed(1)}K</p>
                        </div>
                        <div className="p-3 rounded-md border border-border bg-secondary/20">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Annual Revenue</p>
                          <span className="text-lg font-semibold font-mono">{sel.annualRevenue}M</span>
                          <p className="text-[10px] text-muted-foreground mt-1">Monthly: {sel.monthlyRevenue.toFixed(0)}M</p>
                        </div>
                        <div className="p-3 rounded-md border border-border bg-secondary/20">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">LTV / CAC</p>
                          <span className={cn("text-lg font-semibold font-mono",
                            sel.ltvCacRatio >= 3 ? "text-[var(--color-positive)]" :
                            sel.ltvCacRatio >= 2 ? "text-[var(--color-warning)]" : "text-[var(--color-negative)]"
                          )}>{sel.ltvCacRatio}x</span>
                          <p className="text-[10px] text-muted-foreground mt-1">CAC: {(sel.cac / 1000).toFixed(1)}K | LTV: {(sel.ltv / 1000).toFixed(0)}K</p>
                        </div>
                        <div className="p-3 rounded-md border border-border bg-secondary/20">
                          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">ROI / BEP</p>
                          <span className={cn("text-lg font-semibold font-mono",
                            sel.roi > 25 ? "text-[var(--color-positive)]" :
                            sel.roi > 10 ? "text-[var(--color-warning)]" : "text-[var(--color-negative)]"
                          )}>{sel.roi.toFixed(1)}%</span>
                          <p className="text-[10px] text-muted-foreground mt-1">BEP: {sel.breakEvenMonths}mo | Invest: {sel.totalInvestment}M</p>
                        </div>
                      </div>
                    </div>

                    {/* Coverage & Retention Summary Bar */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-muted-foreground">Delivery Coverage</span>
                          <span className="font-mono">{sel.deliveryCoverage}%</span>
                        </div>
                        <Progress value={sel.deliveryCoverage} className="h-1.5" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-muted-foreground">App Penetration</span>
                          <span className="font-mono">{sel.appPenetration}%</span>
                        </div>
                        <Progress value={sel.appPenetration} className="h-1.5" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-muted-foreground">Retention (M12)</span>
                          <span className="font-mono">{sel.retentionM12}%</span>
                        </div>
                        <Progress value={sel.retentionM12} className="h-1.5" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[10px]">
                          <span className="text-muted-foreground">Digital Readiness</span>
                          <span className="font-mono">{sel.digitalLiteracy}%</span>
                        </div>
                        <Progress value={sel.digitalLiteracy} className="h-1.5" />
                      </div>
                    </div>

                    {/* Charts Row 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* User Growth Curve */}
                      <div>
                        <h4 className="text-xs font-medium text-muted-foreground mb-3">12-Month User & Revenue Growth</h4>
                        <div className="h-[200px] w-full overflow-hidden">
                          <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={calculateO2ORegionResults.userGrowthCurve} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                              <defs>
                                <linearGradient id="colorO2ORegUsers" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor={CHART_COLORS.o2o} stopOpacity={0.2} />
                                  <stop offset="95%" stopColor={CHART_COLORS.o2o} stopOpacity={0} />
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} />
                              <YAxis yAxisId="users" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} />
                              <YAxis yAxisId="rev" orientation="right" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `${v}M`} />
                              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "11px", color: "#e5e5e5" }} />
                              <Area yAxisId="users" type="monotone" dataKey="activeUsers" name="Active Users" stroke={CHART_COLORS.o2o} strokeWidth={1.5} fill="url(#colorO2ORegUsers)" />
                              <Bar yAxisId="users" dataKey="newUsers" name="New Users" fill={CHART_COLORS.primary} fillOpacity={0.5} barSize={8} />
                              <Line yAxisId="rev" type="monotone" dataKey="revenue" name="Revenue (M)" stroke={CHART_COLORS.warning} strokeWidth={2} dot={false} />
                              <Legend wrapperStyle={{ fontSize: "10px" }} />
                            </ComposedChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Zone Radar Profile */}
                      <div>
                        <h4 className="text-xs font-medium text-muted-foreground mb-3">{sel.name} Zone Profile</h4>
                        <div className="h-[200px] w-full overflow-hidden">
                          <ResponsiveContainer width="100%" height="100%">
                            <RadarChart data={sel.radarData}>
                              <PolarGrid stroke={CHART_COLORS.grid} />
                              <PolarAngleAxis dataKey="dim" tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                              <PolarRadiusAxis tick={{ fill: CHART_COLORS.axis, fontSize: 8 }} domain={[0, 100]} />
                              <Radar dataKey="val" stroke={CHART_COLORS.o2o} fill={CHART_COLORS.o2o} fillOpacity={0.25} strokeWidth={2} />
                            </RadarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>

                    {/* Conversion Funnel */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-xs font-medium text-muted-foreground mb-3">User Acquisition Funnel</h4>
                        <div className="space-y-2">
                          {calculateO2ORegionResults.funnelData.map((stage, idx) => {
                            const maxVal = calculateO2ORegionResults.funnelData[0].value
                            const pct = (stage.value / maxVal) * 100
                            const convRate = idx > 0 ? ((stage.value / calculateO2ORegionResults.funnelData[idx - 1].value) * 100).toFixed(1) : "100"
                            return (
                              <div key={stage.stage} className="space-y-1">
                                <div className="flex justify-between items-center">
                                  <span className="text-[11px] text-foreground">{stage.stage}</span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] text-muted-foreground">{convRate}%</span>
                                    <span className="text-xs font-mono">{(stage.value / 1000).toFixed(1)}K</span>
                                  </div>
                                </div>
                                <div className="h-3 bg-secondary/30 rounded-sm overflow-hidden">
                                  <div
                                    className="h-full rounded-sm transition-all"
                                    style={{ width: `${pct}%`, backgroundColor: stage.fill }}
                                  />
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      {/* Tier Comparison */}
                      <div>
                        <h4 className="text-xs font-medium text-muted-foreground mb-3">Tier Performance Summary</h4>
                        <div className="h-[200px] w-full overflow-hidden">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={calculateO2ORegionResults.tierSummary} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                              <XAxis dataKey="tier" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                              <YAxis yAxisId="rev" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `${(v/1000).toFixed(0)}B`} />
                              <YAxis yAxisId="roi" orientation="right" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `${v}%`} />
                              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "11px", color: "#e5e5e5" }} />
                              <Bar yAxisId="rev" dataKey="totalRevenue" name="Total Revenue" fill={CHART_COLORS.o2o} fillOpacity={0.6} radius={[3, 3, 0, 0]} barSize={28} />
                              <Line yAxisId="roi" type="monotone" dataKey="avgROI" name="Avg ROI (%)" stroke={CHART_COLORS.warning} strokeWidth={2} dot={{ r: 3 }} />
                              <Legend wrapperStyle={{ fontSize: "10px" }} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>

                    {/* Zone Ranking Table */}
                    <div>
                      <h4 className="text-xs font-medium text-muted-foreground mb-3">All Zones Ranking</h4>
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs">
                          <thead>
                            <tr className="border-b border-border">
                              <th className="text-left py-2 px-2 text-muted-foreground font-medium">#</th>
                              <th className="text-left py-2 px-2 text-muted-foreground font-medium">Zone</th>
                              <th className="text-center py-2 px-2 text-muted-foreground font-medium">Tier</th>
                              <th className="text-right py-2 px-2 text-muted-foreground font-medium">New Users</th>
                              <th className="text-right py-2 px-2 text-muted-foreground font-medium">Revenue/yr</th>
                              <th className="text-right py-2 px-2 text-muted-foreground font-medium">LTV/CAC</th>
                              <th className="text-right py-2 px-2 text-muted-foreground font-medium">ROI</th>
                              <th className="text-right py-2 px-2 text-muted-foreground font-medium">BEP</th>
                            </tr>
                          </thead>
                          <tbody>
                            {calculateO2ORegionResults.analysedZones.map((z, idx) => (
                              <tr
                                key={z.id}
                                onClick={() => setO2oRegSelectedZone(z.id)}
                                className={cn(
                                  "border-b border-border/50 cursor-pointer transition-colors",
                                  o2oRegSelectedZone === z.id ? "bg-green-500/10" : "hover:bg-secondary/30"
                                )}
                              >
                                <td className="py-2 px-2">
                                  <span className={cn("font-mono",
                                    idx === 0 ? "text-green-400" : idx <= 2 ? "text-cyan-400" : "text-muted-foreground"
                                  )}>{idx + 1}</span>
                                </td>
                                <td className="py-2 px-2 font-medium">{z.name}</td>
                                <td className="py-2 px-2 text-center">
                                  <Badge variant="outline" className={cn("text-[9px]",
                                    z.tier === "Tier 1" ? "border-green-500/40 text-green-400" :
                                    z.tier === "Tier 2" ? "border-cyan-500/40 text-cyan-400" : "border-amber-500/40 text-amber-400"
                                  )}>{z.tier}</Badge>
                                </td>
                                <td className="py-2 px-2 text-right font-mono">{(z.newUsers12m / 1000).toFixed(1)}K</td>
                                <td className="py-2 px-2 text-right font-mono">{z.annualRevenue}M</td>
                                <td className={cn("py-2 px-2 text-right font-mono",
                                  z.ltvCacRatio >= 3 ? "text-[var(--color-positive)]" :
                                  z.ltvCacRatio >= 2 ? "text-[var(--color-warning)]" : "text-[var(--color-negative)]"
                                )}>{z.ltvCacRatio}x</td>
                                <td className={cn("py-2 px-2 text-right font-mono",
                                  z.roi > 25 ? "text-[var(--color-positive)]" :
                                  z.roi > 10 ? "text-[var(--color-warning)]" : "text-[var(--color-negative)]"
                                )}>{z.roi.toFixed(1)}%</td>
                                <td className="py-2 px-2 text-right font-mono">{z.breakEvenMonths}mo</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </>
                )
              })()}

              {/* Warnings */}
              {generateWarnings.filter(w => activeStream === "overall" || w.stream === activeStream || w.stream === "overall").length > 0 && (
                <div className="space-y-2">
                  {generateWarnings
                    .filter(w => activeStream === "overall" || w.stream === activeStream || w.stream === "overall")
                    .slice(0, 3)
                    .map((warning, idx) => (
                      <div
                        key={idx}
                        className={cn(
                          "flex items-start gap-2 p-3 rounded-md border",
                          warning.severity === "critical" && "bg-[var(--color-negative)]/10 border-[var(--color-negative)]/30",
                          warning.severity === "warning" && "bg-[var(--color-warning)]/10 border-[var(--color-warning)]/30",
                          warning.severity === "info" && "bg-accent/10 border-accent/30"
                        )}
                      >
                        {warning.severity === "critical" && <AlertTriangle className="w-4 h-4 text-[var(--color-negative)] shrink-0 mt-0.5" />}
                        {warning.severity === "warning" && <AlertTriangle className="w-4 h-4 text-[var(--color-warning)] shrink-0 mt-0.5" />}
                        {warning.severity === "info" && <Info className="w-4 h-4 text-accent shrink-0 mt-0.5" />}
                        <div>
                          <p className={cn(
                            "text-sm font-medium",
                            warning.severity === "critical" && "text-[var(--color-negative)]",
                            warning.severity === "warning" && "text-[var(--color-warning)]",
                            warning.severity === "info" && "text-accent"
                          )}>
                            {warning.title}
                          </p>
                          <p className="text-xs text-muted-foreground">{warning.description}</p>
                        </div>
                      </div>
                    ))}
                </div>
              )}

              {/* ASP Trend & Elasticity Charts */}
              {activeStream === "asp" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* ASP Monthly Trend */}
                  <div>
                    <h4 className="text-xs font-medium text-muted-foreground mb-3">12-Month ASP Trend</h4>
                    <div className="h-[200px] w-full overflow-hidden">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={calculateASPResults.aspTrendData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorASPRevenue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.2} />
                              <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} />
                          <YAxis yAxisId="asp" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `₩${(v/1000).toFixed(0)}K`} />
                          <YAxis yAxisId="rev" orientation="right" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `${v.toFixed(1)}B`} />
                          <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "11px", color: "#e5e5e5" }} />
                          <Area yAxisId="rev" type="monotone" dataKey="revenue" name="Projected Revenue" stroke={CHART_COLORS.primary} strokeWidth={1.5} fill="url(#colorASPRevenue)" />
                          <Line yAxisId="asp" type="monotone" dataKey="projectedASP" name="Projected ASP" stroke={CHART_COLORS.purple} strokeWidth={2} dot={{ r: 2 }} />
                          <Line yAxisId="asp" type="monotone" dataKey="baselineASP" name="Baseline ASP" stroke={CHART_COLORS.secondary} strokeWidth={1} strokeDasharray="4 4" dot={false} />
                          <Legend wrapperStyle={{ fontSize: "10px" }} />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Price Elasticity Curve */}
                  <div>
                    <h4 className="text-xs font-medium text-muted-foreground mb-3">Price Elasticity Curve ({`e = ${aspElasticity[0].toFixed(1)}`})</h4>
                    <div className="h-[200px] w-full overflow-hidden">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={calculateASPResults.elasticityCurve} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                          <XAxis dataKey="priceChange" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 8 }} interval={2} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} tickFormatter={(v) => `${v}%`} />
                          <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "11px", color: "#e5e5e5" }} />
                          <ReferenceLine y={0} stroke={CHART_COLORS.axis} strokeDasharray="3 3" />
                          <Line type="monotone" dataKey="volumeImpact" name="Volume Impact" stroke={CHART_COLORS.negative} strokeWidth={1.5} dot={false} />
                          <Line type="monotone" dataKey="revenueImpact" name="Revenue Impact" stroke={CHART_COLORS.positive} strokeWidth={2} dot={(props: { cx: number; cy: number; payload: { isCurrent: boolean } }) => {
                            if (props.payload.isCurrent) {
                              return <circle cx={props.cx} cy={props.cy} r={5} fill={CHART_COLORS.warning} stroke="#fff" strokeWidth={2} />
                            }
                            return <circle cx={props.cx} cy={props.cy} r={0} />
                          }} />
                          <Legend wrapperStyle={{ fontSize: "10px" }} />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              {/* Projection Chart */}
              {activeStream !== "asp" && activeStream !== "location" && activeStream !== "o2o-region" && <div className="h-[200px] w-full overflow-hidden">
                <ResponsiveContainer width="100%" height="100%">
                  {activeStream === "overall" ? (
                    <AreaChart data={projectionData}>
                      <defs>
                        <linearGradient id="colorF2F" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={CHART_COLORS.f2f} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={CHART_COLORS.f2f} stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorO2O" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={CHART_COLORS.o2o} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={CHART_COLORS.o2o} stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorB2B" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={CHART_COLORS.b2b} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={CHART_COLORS.b2b} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} tickFormatter={(v) => `₩${v.toFixed(0)}B`} />
                      <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px", color: "#e5e5e5" }} />
                      <Area type="monotone" dataKey="f2f" name="F2F" stackId="1" stroke={CHART_COLORS.f2f} fill="url(#colorF2F)" />
                      <Area type="monotone" dataKey="o2o" name="O2O" stackId="1" stroke={CHART_COLORS.o2o} fill="url(#colorO2O)" />
                      <Area type="monotone" dataKey="b2b" name="B2B" stackId="1" stroke={CHART_COLORS.b2b} fill="url(#colorB2B)" />
                      <ReferenceLine y={12.8} stroke={CHART_COLORS.secondary} strokeDasharray="3 3" />
                    </AreaChart>
                  ) : (
                    <AreaChart data={projectionData}>
                      <defs>
                        <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={activeStream === "f2f" ? CHART_COLORS.f2f : activeStream === "o2o" ? CHART_COLORS.o2o : CHART_COLORS.b2b} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={activeStream === "f2f" ? CHART_COLORS.f2f : activeStream === "o2o" ? CHART_COLORS.o2o : CHART_COLORS.b2b} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} tickFormatter={(v) => `₩${v.toFixed(1)}B`} />
                      <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333", borderRadius: "6px", fontSize: "12px", color: "#e5e5e5" }} />
                      <Area type="monotone" dataKey={activeStream} stroke={activeStream === "f2f" ? CHART_COLORS.f2f : activeStream === "o2o" ? CHART_COLORS.o2o : CHART_COLORS.b2b} strokeWidth={2} fill="url(#colorProjected)" />
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </div>}
            </CardContent>
          </Card>
        </div>

        {/* Cross-Stream Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Radar Comparison */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Cross-Stream Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[280px] w-full overflow-hidden">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke={CHART_COLORS.grid} />
                    <PolarAngleAxis dataKey="metric" tick={{ fill: CHART_COLORS.axis, fontSize: 10 }} />
                    <PolarRadiusAxis tick={{ fill: CHART_COLORS.axis, fontSize: 8 }} />
                    <Radar name="F2F" dataKey="f2f" stroke={CHART_COLORS.f2f} fill={CHART_COLORS.f2f} fillOpacity={0.2} />
                    <Radar name="O2O" dataKey="o2o" stroke={CHART_COLORS.o2o} fill={CHART_COLORS.o2o} fillOpacity={0.2} />
                    <Radar name="B2B" dataKey="b2b" stroke={CHART_COLORS.b2b} fill={CHART_COLORS.b2b} fillOpacity={0.2} />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* AI Recommendations */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-accent" />
                <CardTitle className="text-sm font-medium">AI Recommendations</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 rounded-md bg-[var(--color-positive)]/10 border border-[var(--color-positive)]/30">
                <div className="flex items-center gap-2 mb-1">
                  <Check className="w-3 h-3 text-[var(--color-positive)]" />
                  <span className="text-xs font-medium text-[var(--color-positive)]">Recommended Action</span>
                </div>
                <p className="text-sm text-foreground">Increase O2O subscription push to 40%+ for optimal LTV/CAC ratio</p>
                <p className="text-xs text-muted-foreground mt-1">Expected impact: +₩180M annual revenue</p>
              </div>
              <div className="p-3 rounded-md bg-accent/10 border border-accent/30">
                <div className="flex items-center gap-2 mb-1">
                  <Info className="w-3 h-3 text-accent" />
                  <span className="text-xs font-medium text-accent">Opportunity</span>
                </div>
                <p className="text-sm text-foreground">F2F premium conversion at {f2fPremiumConversion[0]}% can be increased with targeted campaigns</p>
                <p className="text-xs text-muted-foreground mt-1">Industry benchmark: 35-40%</p>
              </div>
              <div className="p-3 rounded-md bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/30">
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle className="w-3 h-3 text-[var(--color-warning)]" />
                  <span className="text-xs font-medium text-[var(--color-warning)]">Trade-off Alert</span>
                </div>
  <p className="text-sm text-foreground">B2B price discounting beyond 8% significantly impacts margin</p>
  <p className="text-xs text-muted-foreground mt-1">Consider value-add services instead</p>
  </div>
  <div className="p-3 rounded-md bg-green-500/10 border border-green-500/30">
    <div className="flex items-center gap-2 mb-1">
      <Globe className="w-3 h-3 text-green-400" />
      <span className="text-xs font-medium text-green-400">O2O Regional Insight</span>
    </div>
    <p className="text-sm text-foreground">
      {calculateO2ORegionResults.analysedZones.filter(z => z.tier !== "Tier 1").length} untapped zones with avg LTV/CAC {calculateO2ORegionResults.tierSummary[1]?.avgLtvCac}x
    </p>
    <p className="text-xs text-muted-foreground mt-1">
      Total addressable: {(calculateO2ORegionResults.analysedZones.reduce((s, z) => s + z.newUsers12m, 0) / 1000).toFixed(0)}K new users across all zones
    </p>
  </div>
  <div className="p-3 rounded-md bg-emerald-500/10 border border-emerald-500/30">
    <div className="flex items-center gap-2 mb-1">
      <MapPin className="w-3 h-3 text-emerald-400" />
      <span className="text-xs font-medium text-emerald-400">Location Insight</span>
    </div>
    <p className="text-sm text-foreground">
      {calculateLocationResults.scoredRegions[0]?.name} ranks highest with {calculateLocationResults.scoredRegions[0]?.saturation.toFixed(0)}% saturation
    </p>
    <p className="text-xs text-muted-foreground mt-1">
      ROI: {calculateLocationResults.scoredRegions[0]?.roi.toFixed(1)}% | BEP: {calculateLocationResults.scoredRegions[0]?.breakEvenMonths}mo
    </p>
  </div>
  </CardContent>
  </Card>
  </div>

        {/* Saved Scenarios */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Saved Scenarios</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { name: "Conservative Growth", description: "Balanced expansion across all streams", revenue: "+4.2%", margin: "+0.8%", focus: "overall" },
                { name: "F2F Expansion", description: "Aggressive store network growth", revenue: "+8.5%", margin: "-0.5%", focus: "f2f" },
                { name: "Digital First", description: "O2O channel priority investment", revenue: "+12.3%", margin: "+1.8%", focus: "o2o" },
                { name: "Enterprise Push", description: "B2B market share expansion", revenue: "+5.8%", margin: "+0.3%", focus: "b2b" },
                { name: "New Location", description: "Low-saturation blue ocean expansion", revenue: "+6.5%", margin: "+1.2%", focus: "location" },
                { name: "O2O Regional", description: "Tier 2/3 market digital penetration", revenue: "+9.8%", margin: "+1.5%", focus: "o2o-region" },
              ].map((scenario) => (
                <button
                  key={scenario.name}
                  className="p-4 rounded-md border border-border bg-secondary/20 hover:bg-secondary/40 transition-colors text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium">{scenario.name}</h4>
                    <Badge variant="outline" className="text-[10px]">
                      {scenario.focus === "f2f" && <Store className="w-2 h-2 mr-1" />}
                      {scenario.focus === "o2o" && <Smartphone className="w-2 h-2 mr-1" />}
                      {scenario.focus === "b2b" && <Building2 className="w-2 h-2 mr-1" />}
                      {scenario.focus === "overall" && <Target className="w-2 h-2 mr-1" />}
                      {scenario.focus === "location" && <MapPin className="w-2 h-2 mr-1" />}
                      {scenario.focus === "o2o-region" && <Globe className="w-2 h-2 mr-1" />}
                      {scenario.focus.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">{scenario.description}</p>
                  <div className="flex gap-4">
                    <div>
                      <span className="text-[10px] text-muted-foreground">Revenue</span>
                      <p className="text-sm font-mono text-[var(--color-positive)]">{scenario.revenue}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-muted-foreground">Margin</span>
                      <p className={cn("text-sm font-mono", scenario.margin.startsWith("+") ? "text-[var(--color-positive)]" : "text-[var(--color-negative)]")}>
                        {scenario.margin}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
