"use client"

import React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus, X, ArrowRight, Info } from "lucide-react"
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts"

// Palantir-style colors
const CHART_COLORS = {
  primary: "#22d3ee",
  secondary: "#a3a3a3",
  positive: "#4ade80",
  warning: "#facc15",
  negative: "#f87171",
  grid: "#333333",
  axis: "#737373",
}

// Detail data for each KPI
const kpiDetails: Record<string, {
  description: string
  formula?: string
  breakdown: { label: string; value: string; change: number }[]
  trendData: { date: string; value: number; target?: number }[]
  insights: string[]
  relatedKPIs: string[]
}> = {
  "Total Revenue": {
    description: "전체 매출액 - 모든 채널(F2F, O2O, B2B)의 총 매출 합계",
    formula: "F2F Revenue + O2O Revenue + B2B Revenue",
    breakdown: [
      { label: "F2F Franchise", value: "₩7.9B", change: 3.2 },
      { label: "O2O App-based", value: "₩3.2B", change: 12.5 },
      { label: "B2B Corporate", value: "₩1.7B", change: -1.2 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 11.5 + Math.random() * 2 + i * 0.1,
      target: 12 + i * 0.15,
    })),
    insights: [
      "O2O 채널이 전년 대비 12.5% 성장하며 전체 매출 상승 견인",
      "B2B 부문 호텔 계약 종료로 인한 일시적 하락",
      "F2F 신규 가맹점 15개 오픈으로 안정적 성장 유지",
    ],
    relatedKPIs: ["Gross Margin", "Active Stores", "Total Orders"],
  },
  "Gross Margin": {
    description: "매출총이익률 - 매출에서 매출원가를 제외한 비율",
    formula: "(Revenue - COGS) / Revenue × 100",
    breakdown: [
      { label: "F2F Margin", value: "45.2%", change: 0.8 },
      { label: "O2O Margin", value: "38.5%", change: 2.1 },
      { label: "B2B Margin", value: "35.8%", change: -0.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 40 + Math.random() * 4,
      target: 43,
    })),
    insights: [
      "에너지 비용 상승으로 인한 마진 압박 (전월 대비 +8% 전력비)",
      "O2O 자동화 설비 투자 효과로 인건비 절감",
      "세제 원가 협상으로 3% 원가 절감 달성",
    ],
    relatedKPIs: ["Total Revenue", "Contribution Margin", "Capacity Util."],
  },
  "Contribution Margin": {
    description: "공헌이익률 - 변동비를 제외한 매출 기여도",
    formula: "(Revenue - Variable Costs) / Revenue × 100",
    breakdown: [
      { label: "F2F Contribution", value: "32.1%", change: -0.2 },
      { label: "O2O Contribution", value: "25.8%", change: 1.5 },
      { label: "B2B Contribution", value: "22.4%", change: -1.8 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 27 + Math.random() * 3,
      target: 30,
    })),
    insights: [
      "배송비 상승이 O2O 공헌이익에 영향",
      "B2B 대량 할인 정책으로 마진 하락",
      "자동화 투자로 장기적 개선 예상",
    ],
    relatedKPIs: ["Gross Margin", "Total Revenue"],
  },
  "Active Stores": {
    description: "활성 가맹점 수 - 현재 운영 중인 전체 가맹점",
    breakdown: [
      { label: "Seoul Metro", value: "487", change: 3.5 },
      { label: "Gyeonggi", value: "312", change: 2.8 },
      { label: "Busan/Gyeongnam", value: "245", change: 1.2 },
      { label: "Other Regions", value: "803", change: 1.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 1780 + i * 6 + Math.floor(Math.random() * 10),
    })),
    insights: [
      "수도권 신규 출점 집중 (월 평균 8개점)",
      "지방 가맹점 폐점률 감소 (2.1% → 1.8%)",
      "프리미엄 매장 전환 프로그램 진행 중",
    ],
    relatedKPIs: ["Total Revenue", "SSSG", "Capacity Util."],
  },
  "Active Customers": {
    description: "활성 고객 수 - 최근 30일 내 이용 고객",
    breakdown: [
      { label: "F2F Customers", value: "298K", change: 2.1 },
      { label: "O2O Users", value: "312K", change: 15.2 },
      { label: "B2B Accounts", value: "284", change: 4.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 420 + i * 5 + Math.random() * 20,
    })),
    insights: [
      "O2O 앱 리뉴얼 후 신규 가입 급증",
      "F2F 멤버십 프로그램 효과로 재방문율 상승",
      "B2B 신규 호텔 계약 5건 진행 중",
    ],
    relatedKPIs: ["Total Orders", "Retention", "Total Revenue"],
  },
  "Total Orders": {
    description: "총 주문 건수 - 전 채널 월간 주문 합계",
    breakdown: [
      { label: "F2F Orders", value: "1.2M", change: 4.2 },
      { label: "O2O Orders", value: "780K", change: 12.8 },
      { label: "B2B Orders", value: "125K", change: 2.1 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 1.8 + i * 0.025 + Math.random() * 0.1,
    })),
    insights: [
      "O2O 정기구독 서비스 주문 비중 증가 (18% → 24%)",
      "F2F 프리미엄 서비스 주문 증가",
      "평균 주문 단가 상승 추세",
    ],
    relatedKPIs: ["Total Revenue", "Active Customers", "Retention"],
  },
  "Channel Mix F2F": {
    description: "F2F 채널 비중 - 전체 매출 중 대면 가맹 비율",
    breakdown: [
      { label: "F2F Share", value: "62%", change: -2.1 },
      { label: "O2O Share", value: "25%", change: 3.2 },
      { label: "B2B Share", value: "13%", change: -1.1 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 68 - i * 0.5 + Math.random() * 2,
    })),
    insights: [
      "O2O 채널 성장에 따른 자연스러운 믹스 변화",
      "F2F 매출은 증가하나 비중은 감소 추세",
      "채널 다각화 전략 목표 달성 중 (목표: F2F 55%)",
    ],
    relatedKPIs: ["Total Revenue", "Active Stores"],
  },
  "SSSG": {
    description: "동일점포 매출 성장률 (Same-Store Sales Growth)",
    formula: "(Current Period Sales - Prior Period Sales) / Prior Period Sales × 100",
    breakdown: [
      { label: "Seoul Metro", value: "+4.2%", change: 1.2 },
      { label: "Gyeonggi", value: "+3.8%", change: 0.8 },
      { label: "Busan Region", value: "-1.2%", change: -2.5 },
      { label: "Other Regions", value: "+2.1%", change: 0.3 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 2 + Math.random() * 3 - 1,
      target: 3,
    })),
    insights: [
      "부산 지역 경쟁 심화로 SSSG 하락",
      "서울 프리미엄 매장 전환 효과 발현",
      "마케팅 캠페인 효과로 전반적 상승세",
    ],
    relatedKPIs: ["Total Revenue", "Active Stores", "Active Customers"],
  },
  "Retention": {
    description: "고객 유지율 - 재이용 고객 비율",
    formula: "Returning Customers / Total Customers × 100",
    breakdown: [
      { label: "F2F Retention", value: "82.3%", change: 1.5 },
      { label: "O2O Retention", value: "71.2%", change: 2.8 },
      { label: "B2B Retention", value: "92.1%", change: -0.8 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 75 + Math.random() * 5,
      target: 80,
    })),
    insights: [
      "멤버십 프로그램 리뉴얼 효과로 F2F 유지율 상승",
      "O2O 푸시 알림 최적화로 재주문율 개선",
      "B2B 계약 갱신 시즌 앞두고 관리 강화 필요",
    ],
    relatedKPIs: ["Active Customers", "Total Orders", "Total Revenue"],
  },
  "Capacity Util.": {
    description: "설비 가동률 - 전체 세탁 설비 활용 비율",
    formula: "Actual Output / Maximum Capacity × 100",
    breakdown: [
      { label: "Seoul Metro", value: "94.2%", change: 5.2 },
      { label: "Gyeonggi", value: "87.5%", change: 3.8 },
      { label: "Busan Region", value: "78.3%", change: 1.2 },
      { label: "Other Regions", value: "72.1%", change: 2.1 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 78 + i * 0.5 + Math.random() * 3,
      target: 85,
    })),
    insights: [
      "서울 지역 가동률 임계치 초과 - 설비 확장 검토 필요",
      "지방 지역 유휴 설비 활용 방안 수립 중",
      "야간 가동 확대로 피크 분산 효과",
    ],
    relatedKPIs: ["Active Stores", "Total Orders", "SSSG"],
  },
  // F2F specific KPIs
  "F2F Revenue": {
    description: "대면 가맹점 매출 - F2F 채널 총 매출액",
    breakdown: [
      { label: "Seoul Metro", value: "₩2.8B", change: 4.2 },
      { label: "Gyeonggi", value: "₩1.9B", change: 3.5 },
      { label: "Busan/Gyeongnam", value: "₩1.4B", change: 1.8 },
      { label: "Other Regions", value: "₩1.8B", change: 2.9 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 7.2 + Math.random() * 0.8 + i * 0.05,
      target: 7.5 + i * 0.08,
    })),
    insights: [
      "서울 지역 프리미엄 서비스 매출 비중 증가",
      "경기도 신규 가맹점 성과 양호",
      "지방 가맹점 매출 안정화 추세",
    ],
    relatedKPIs: ["Active Stores", "SSSG", "Capacity Util."],
  },
  // O2O specific KPIs
  "O2O Revenue": {
    description: "O2O 앱 매출 - 비대면 주문 총 매출액",
    breakdown: [
      { label: "Regular Orders", value: "₩1.8B", change: 10.5 },
      { label: "Subscription", value: "₩0.9B", change: 22.3 },
      { label: "Premium Service", value: "₩0.5B", change: 15.8 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 2.5 + Math.random() * 0.5 + i * 0.08,
      target: 2.8 + i * 0.1,
    })),
    insights: [
      "정기구독 서비스 매출 급성장 중",
      "앱 리뉴얼 후 전환율 18% 상승",
      "프리미엄 서비스 수요 증가세",
    ],
    relatedKPIs: ["Active Users", "Order Frequency", "O2O Retention"],
  },
  "Active Users": {
    description: "활성 사용자 - 최근 30일 내 앱 이용 고객",
    breakdown: [
      { label: "Monthly Active", value: "312K", change: 15.2 },
      { label: "Weekly Active", value: "185K", change: 12.8 },
      { label: "Daily Active", value: "48K", change: 18.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 250 + i * 6 + Math.random() * 15,
    })),
    insights: [
      "신규 가입자 증가세 지속",
      "푸시 알림 최적화로 DAU 상승",
      "소셜 공유 기능 통한 바이럴 효과",
    ],
    relatedKPIs: ["O2O Revenue", "Order Frequency", "O2O Retention"],
  },
  "Order Frequency": {
    description: "주문 빈도 - 월간 평균 주문 횟수",
    formula: "Total Orders / Active Users",
    breakdown: [
      { label: "Power Users (5+/mo)", value: "2.8/mo", change: 8.2 },
      { label: "Regular (2-4/mo)", value: "2.4/mo", change: 5.5 },
      { label: "Casual (1/mo)", value: "1.2/mo", change: 3.2 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 2.1 + Math.random() * 0.4 + i * 0.02,
      target: 2.5,
    })),
    insights: [
      "정기구독 전환 유도 캠페인 효과",
      "리마인더 알림으로 재주문 유도 성공",
      "Power User 비중 증가 추세",
    ],
    relatedKPIs: ["Active Users", "O2O Revenue", "O2O Retention"],
  },
  "O2O Retention": {
    description: "O2O 고객 유지율 - 재이용 고객 비율",
    formula: "Returning Users / Total Users × 100",
    breakdown: [
      { label: "1-Month Retention", value: "71.2%", change: 2.8 },
      { label: "3-Month Retention", value: "58.5%", change: 3.5 },
      { label: "6-Month Retention", value: "42.1%", change: 4.2 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 68 + Math.random() * 5 + i * 0.3,
      target: 75,
    })),
    insights: [
      "온보딩 개선으로 초기 이탈률 감소",
      "정기구독자 장기 유지율 85% 달성",
      "휴면 고객 재활성화 캠페인 진행 중",
    ],
    relatedKPIs: ["Active Users", "Order Frequency", "O2O Revenue"],
  },
  // B2B specific KPIs
  "B2B Revenue": {
    description: "B2B 법인 매출 - 기업 고객 총 매출액",
    breakdown: [
      { label: "Hotel Segment", value: "₩765M", change: -3.2 },
      { label: "Medical Segment", value: "₩544M", change: 5.8 },
      { label: "Corporate Segment", value: "₩391M", change: 2.1 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 1.65 + Math.random() * 0.15 - (i > 8 ? 0.1 : 0),
      target: 1.8,
    })),
    insights: [
      "호텔 부문 계약 종료 영향 (그랜드호텔 계약 만료)",
      "의료 부문 신규 계약 증가세",
      "기업 고객 단가 인상 협상 진행 중",
    ],
    relatedKPIs: ["B2B Accounts", "B2B Retention", "Avg Contract"],
  },
  "B2B Accounts": {
    description: "B2B 계약 고객 수 - 활성 법인 고객 수",
    breakdown: [
      { label: "Hotel", value: "128", change: -2.3 },
      { label: "Medical", value: "89", change: 12.5 },
      { label: "Corporate", value: "67", change: 8.2 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 270 + i * 1.5 + Math.floor(Math.random() * 5),
    })),
    insights: [
      "의료 부문 신규 계약 활발",
      "중소기업 타겟 영업 확대",
      "호텔 부문 재계약률 관리 필요",
    ],
    relatedKPIs: ["B2B Revenue", "B2B Retention", "Avg Contract"],
  },
  "B2B Retention": {
    description: "B2B 계약 유지율 - 계약 갱신 비율",
    formula: "Renewed Contracts / Expiring Contracts × 100",
    breakdown: [
      { label: "Hotel", value: "88.5%", change: -2.1 },
      { label: "Medical", value: "95.2%", change: 1.5 },
      { label: "Corporate", value: "93.8%", change: 0.8 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 91 + Math.random() * 3,
      target: 95,
    })),
    insights: [
      "호텔 부문 경쟁 심화로 유지율 하락",
      "의료 부문 높은 만족도 유지",
      "계약 갱신 3개월 전 선제적 관리 필요",
    ],
    relatedKPIs: ["B2B Revenue", "B2B Accounts", "Avg Contract"],
  },
  "Avg Contract": {
    description: "평균 계약 금액 - B2B 계약당 월 평균 매출",
    formula: "B2B Revenue / Active Accounts",
    breakdown: [
      { label: "Hotel Avg", value: "₩5.98M", change: -0.9 },
      { label: "Medical Avg", value: "₩6.11M", change: 3.2 },
      { label: "Corporate Avg", value: "₩5.84M", change: 1.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 5.8 + Math.random() * 0.6 + i * 0.03,
      target: 6.5,
    })),
    insights: [
      "프리미엄 서비스 업셀링 전략 효과",
      "대형 계약 비중 증가 추세",
      "가격 인상 협상 진행 중",
    ],
    relatedKPIs: ["B2B Revenue", "B2B Accounts", "B2B Retention"],
  },
  // F2F additional KPIs
  "Avg Ticket": {
    description: "평균 객단가 - 주문당 평균 결제 금액",
    formula: "Total Revenue / Total Orders",
    breakdown: [
      { label: "Seoul Metro", value: "₩21,200", change: 3.5 },
      { label: "Gyeonggi", value: "₩18,800", change: 2.1 },
      { label: "Busan Region", value: "₩16,500", change: 1.2 },
      { label: "Other Regions", value: "₩15,200", change: 0.8 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 17.5 + Math.random() * 1.5 + i * 0.08,
      target: 19,
    })),
    insights: [
      "프리미엄 서비스 이용 증가로 객단가 상승",
      "번들 패키지 판매 전략 효과",
      "지방 지역 객단가 개선 필요",
    ],
    relatedKPIs: ["Total Revenue", "Total Orders", "Active Customers"],
  },
  "Orders/Day": {
    description: "일평균 주문 건수 - 전체 가맹점 일간 주문 합계",
    breakdown: [
      { label: "Seoul Metro", value: "18.2K", change: 5.2 },
      { label: "Gyeonggi", value: "12.5K", change: 4.1 },
      { label: "Busan Region", value: "6.8K", change: 2.8 },
      { label: "Other Regions", value: "4.8K", change: 3.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 38 + Math.random() * 5 + i * 0.4,
      target: 45,
    })),
    insights: [
      "주말 주문 증가율 높음 (+15%)",
      "평일 오전 시간대 주문 확대 필요",
      "시즌 영향: 봄/가을 피크",
    ],
    relatedKPIs: ["Total Revenue", "Capacity Util.", "Active Stores"],
  },
  "New Stores": {
    description: "신규 오픈 매장 수 - 당월 신규 가맹 계약 완료 매장",
    breakdown: [
      { label: "Seoul Metro", value: "6", change: 50.0 },
      { label: "Gyeonggi", value: "5", change: 25.0 },
      { label: "Busan Region", value: "2", change: 0.0 },
      { label: "Other Regions", value: "2", change: 0.0 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 10 + Math.floor(Math.random() * 8),
    })),
    insights: [
      "수도권 중심 출점 전략 지속",
      "프리미엄 매장 전환 프로그램 병행",
      "지방 거점 도시 확대 검토 중",
    ],
    relatedKPIs: ["Active Stores", "SSSG", "Total Revenue"],
  },
  "Closed Stores": {
    description: "폐점 매장 수 - 당월 계약 종료/해지 매장",
    breakdown: [
      { label: "Seoul Metro", value: "1", change: -50.0 },
      { label: "Gyeonggi", value: "1", change: 0.0 },
      { label: "Busan Region", value: "1", change: 0.0 },
      { label: "Other Regions", value: "0", change: -100.0 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 3 + Math.floor(Math.random() * 4),
    })),
    insights: [
      "폐점률 감소 추세 (2.1% → 1.8%)",
      "사전 경영 컨설팅으로 폐점 예방",
      "부진 매장 조기 인수/전환 정책",
    ],
    relatedKPIs: ["Active Stores", "SSSG", "Retention"],
  },
  "Avg Visits/Mo": {
    description: "월평균 방문 횟수 - 고객당 월간 평균 이용 횟수",
    formula: "Total Visits / Active Customers",
    breakdown: [
      { label: "Members", value: "3.8", change: 5.2 },
      { label: "Non-Members", value: "1.5", change: 1.8 },
      { label: "Premium", value: "5.2", change: 8.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 2.5 + Math.random() * 0.5 + i * 0.02,
      target: 3.0,
    })),
    insights: [
      "멤버십 가입 고객 방문 빈도 높음",
      "포인트 적립 프로그램 효과",
      "프리미엄 고객 충성도 강화 중",
    ],
    relatedKPIs: ["Active Customers", "Retention", "Total Revenue"],
  },
  // O2O additional KPIs
  "Revenue/User": {
    description: "사용자당 매출 - 활성 사용자 1인당 평균 매출",
    formula: "O2O Revenue / Active Users",
    breakdown: [
      { label: "Subscription Users", value: "₩15,200", change: 12.5 },
      { label: "Regular Users", value: "₩8,500", change: 5.8 },
      { label: "New Users", value: "₩4,200", change: 8.2 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 9.5 + Math.random() * 1 + i * 0.06,
      target: 11,
    })),
    insights: [
      "정기구독자 ARPU가 일반 사용자 대비 1.8배",
      "프리미엄 서비스 업셀링 전략 효과",
      "신규 사용자 첫 구매 프로모션 영향",
    ],
    relatedKPIs: ["O2O Revenue", "Active Users", "LTV"],
  },
  "MAU": {
    description: "월간 활성 사용자 - 30일 내 1회 이상 앱 실행 사용자",
    breakdown: [
      { label: "Returning Users", value: "142K", change: 15.8 },
      { label: "New Users", value: "43K", change: 28.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 150 + i * 3.5 + Math.random() * 10,
    })),
    insights: [
      "앱 리뉴얼 이후 MAU 급증",
      "푸시 알림 최적화로 재방문율 상승",
      "신규 사용자 유입 채널 다각화",
    ],
    relatedKPIs: ["DAU", "Active Users", "O2O Retention"],
  },
  "DAU": {
    description: "일간 활성 사용자 - 당일 앱 실행 사용자",
    breakdown: [
      { label: "Weekday Avg", value: "38K", change: 18.5 },
      { label: "Weekend Avg", value: "52K", change: 25.2 },
    ],
    trendData: Array.from({ length: 30 }, (_, i) => ({
      date: `${i + 1}일`,
      value: 38 + (i % 7 >= 5 ? 14 : 0) + Math.random() * 5,
    })),
    insights: [
      "주말 DAU가 평일 대비 37% 높음",
      "오전 9-11시 피크 타임",
      "알림 발송 시간 최적화 진행",
    ],
    relatedKPIs: ["MAU", "Session Duration", "Order Frequency"],
  },
  "Session Duration": {
    description: "평균 세션 시간 - 앱 실행당 평균 사용 시간",
    breakdown: [
      { label: "Browse", value: "2.1min", change: 5.2 },
      { label: "Order Flow", value: "1.5min", change: -8.5 },
      { label: "Account", value: "0.6min", change: 2.1 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 3.8 + Math.random() * 0.6 + i * 0.03,
      target: 5,
    })),
    insights: [
      "주문 플로우 간소화로 시간 단축",
      "서비스 탐색 시간 증가 (긍정적)",
      "UX 개선 효과 지속",
    ],
    relatedKPIs: ["DAU", "Order Frequency", "O2O Retention"],
  },
  "CAC": {
    description: "고객 획득 비용 - 신규 고객 1인 획득에 소요된 마케팅 비용",
    formula: "Marketing Spend / New Customers",
    breakdown: [
      { label: "Paid Search", value: "₩12,500", change: -8.5 },
      { label: "Social", value: "₩6,200", change: -15.2 },
      { label: "Referral", value: "₩3,800", change: -22.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 11 - i * 0.2 + Math.random() * 1,
      target: 7,
    })),
    insights: [
      "레퍼럴 프로그램 강화로 CAC 크게 감소",
      "소셜 광고 타겟팅 최적화 효과",
      "브랜드 인지도 상승으로 자연 유입 증가",
    ],
    relatedKPIs: ["LTV", "LTV/CAC", "Active Users"],
  },
  "LTV": {
    description: "고객 생애 가치 - 고객 1인이 생애 동안 창출하는 예상 매출",
    formula: "ARPU × Avg Customer Lifespan",
    breakdown: [
      { label: "Subscription", value: "₩285K", change: 12.5 },
      { label: "Regular", value: "₩98K", change: 8.2 },
      { label: "Casual", value: "₩42K", change: 5.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 125 + i * 1.5 + Math.random() * 8,
      target: 150,
    })),
    insights: [
      "정기구독자 LTV가 일반 고객 대비 2.9배",
      "유지율 개선으로 LTV 지속 상승",
      "프리미엄 서비스 확대 전략 효과",
    ],
    relatedKPIs: ["CAC", "LTV/CAC", "O2O Retention"],
  },
  "LTV/CAC": {
    description: "LTV 대 CAC 비율 - 고객 획득 효율성 지표",
    formula: "LTV / CAC",
    breakdown: [
      { label: "Subscription", value: "22.8x", change: 25.5 },
      { label: "Regular", value: "11.5x", change: 18.2 },
      { label: "Casual", value: "4.9x", change: 12.8 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 12 + i * 0.4 + Math.random() * 2,
      target: 20,
    })),
    insights: [
      "3x 이상이면 건전한 유닛 이코노믹스",
      "정기구독 전환 유도가 핵심 성장 동력",
      "마케팅 효율성 지속 개선 중",
    ],
    relatedKPIs: ["LTV", "CAC", "O2O Revenue"],
  },
  // B2B additional KPIs
  "Revenue/Account": {
    description: "계정당 매출 - B2B 고객 1개당 월평균 매출",
    formula: "B2B Revenue / Active Accounts",
    breakdown: [
      { label: "Hotel", value: "₩5.98M", change: -0.9 },
      { label: "Medical", value: "₩6.11M", change: 3.2 },
      { label: "Corporate", value: "₩5.84M", change: 1.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 5.8 + Math.random() * 0.4 + i * 0.015,
      target: 6.5,
    })),
    insights: [
      "의료 부문 고객당 매출 최고",
      "호텔 부문 단가 하락 압박",
      "업셀링으로 계정당 매출 확대 추진",
    ],
    relatedKPIs: ["B2B Revenue", "B2B Accounts", "Avg Contract"],
  },
  "New Accounts": {
    description: "신규 계약 고객 - 당월 신규 계약 체결 법인 수",
    breakdown: [
      { label: "Hotel", value: "3", change: 0 },
      { label: "Medical", value: "6", change: 50.0 },
      { label: "Corporate", value: "3", change: 0 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 8 + Math.floor(Math.random() * 6),
    })),
    insights: [
      "의료 부문 신규 계약 활발",
      "영업팀 확대로 신규 계약 증가",
      "소형 기업 타겟 영업 강화",
    ],
    relatedKPIs: ["B2B Accounts", "Pipeline Value", "Win Rate"],
  },
  "At-Risk Accounts": {
    description: "위험 계정 - 이탈 위험이 높은 고객 수",
    breakdown: [
      { label: "High Risk", value: "3", change: 50.0 },
      { label: "Medium Risk", value: "5", change: 25.0 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 5 + Math.floor(Math.random() * 4),
    })),
    insights: [
      "호텔 부문 경쟁 심화로 위험 계정 증가",
      "계약 갱신 3개월 전 선제적 관리 필요",
      "CS팀 특별 관리 프로그램 가동",
    ],
    relatedKPIs: ["B2B Retention", "Churn Rate", "NPS Score"],
  },
  "NPS Score": {
    description: "순 추천 지수 - 고객 추천 의향 점수 (-100~100)",
    formula: "% Promoters - % Detractors",
    breakdown: [
      { label: "Hotel", value: "68", change: -5.2 },
      { label: "Medical", value: "78", change: 2.5 },
      { label: "Corporate", value: "71", change: -1.8 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 72 + Math.random() * 6 - 3,
      target: 75,
    })),
    insights: [
      "의료 부문 만족도 최고",
      "호텔 부문 서비스 불만 증가 - 원인 분석 필요",
      "NPS 70+ 유지가 목표",
    ],
    relatedKPIs: ["B2B Retention", "At-Risk Accounts", "Churn Rate"],
  },
  "Churn Rate": {
    description: "이탈률 - 계약 해지/만료 고객 비율",
    formula: "Churned Accounts / Total Accounts × 100",
    breakdown: [
      { label: "Hotel", value: "3.2%", change: 0.8 },
      { label: "Medical", value: "1.2%", change: -0.2 },
      { label: "Corporate", value: "1.8%", change: 0.3 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 2 + Math.random() * 0.5,
      target: 1.5,
    })),
    insights: [
      "호텔 부문 이탈률 상승 주의",
      "경쟁사 공격적 가격 정책 영향",
      "이탈 예방 프로그램 강화 필요",
    ],
    relatedKPIs: ["B2B Retention", "NPS Score", "At-Risk Accounts"],
  },
  "Pipeline Value": {
    description: "파이프라인 가치 - 진행 중인 영업 기회 총 금액",
    breakdown: [
      { label: "Hotel", value: "₩180M", change: 12.5 },
      { label: "Medical", value: "₩145M", change: 22.8 },
      { label: "Corporate", value: "₩95M", change: 8.5 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 350 + i * 6 + Math.random() * 30,
    })),
    insights: [
      "의료 부문 파이프라인 급증",
      "대형 호텔 체인 협상 진행 중",
      "Q2 목표 달성 가능성 높음",
    ],
    relatedKPIs: ["Win Rate", "New Accounts", "Avg Deal Size"],
  },
  "Win Rate": {
    description: "수주율 - 영업 기회 중 계약 성공 비율",
    formula: "Won Deals / Total Opportunities × 100",
    breakdown: [
      { label: "Hotel", value: "28%", change: -2.5 },
      { label: "Medical", value: "42%", change: 5.8 },
      { label: "Corporate", value: "35%", change: 3.2 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 32 + Math.random() * 6,
      target: 40,
    })),
    insights: [
      "의료 부문 전문성으로 높은 수주율",
      "호텔 부문 경쟁 심화로 수주율 하락",
      "제안서 품질 개선 프로젝트 진행",
    ],
    relatedKPIs: ["Pipeline Value", "New Accounts", "Avg Deal Size"],
  },
  "Avg Deal Size": {
    description: "평균 거래 규모 - 신규 계약 평균 금액",
    breakdown: [
      { label: "Hotel", value: "₩42M", change: 5.2 },
      { label: "Medical", value: "₩38M", change: 12.5 },
      { label: "Corporate", value: "₩28M", change: 8.8 },
    ],
    trendData: Array.from({ length: 12 }, (_, i) => ({
      date: `${i + 1}월`,
      value: 32 + Math.random() * 6 + i * 0.3,
      target: 40,
    })),
    insights: [
      "호텔 부문 대형 계약 비중 증가",
      "번들 패키지로 계약 규모 확대",
      "중소기업 시장 진입으로 평균은 하락 가능",
    ],
    relatedKPIs: ["Pipeline Value", "Win Rate", "New Accounts"],
  },
}

export interface KPIData {
  label: string
  value: string
  change?: number
  changeLabel?: string
  status?: "positive" | "negative" | "neutral" | "warning"
  onClick?: () => void
}

export interface KPISection {
  title: string
  titleKo?: string
  icon?: React.ReactNode
  color?: string
  items: KPIData[]
}

interface KPIStripProps {
  items?: KPIData[]
  sections?: KPISection[]
  className?: string
}

export function KPIStrip({ items, sections, className }: KPIStripProps) {
  const [selectedKPI, setSelectedKPI] = useState<string | null>(null)
  const [selectedBreakdown, setSelectedBreakdown] = useState<string | null>(null)

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "positive":
        return "text-[var(--color-positive)]"
      case "negative":
        return "text-[var(--color-negative)]"
      case "warning":
        return "text-[var(--color-warning)]"
      default:
        return "text-muted-foreground"
    }
  }

  const getTrendIcon = (change?: number) => {
    if (change === undefined) return null
    if (change > 0) return <TrendingUp className="w-3 h-3" />
    if (change < 0) return <TrendingDown className="w-3 h-3" />
    return <Minus className="w-3 h-3" />
  }

  // Flatten all items for finding selected
  const allItems = sections 
    ? sections.flatMap(s => s.items) 
    : items || []
  
  const selectedDetail = selectedKPI ? kpiDetails[selectedKPI] : null
  const selectedItem = allItems.find(item => item.label === selectedKPI)

  // Generate filtered trend data based on selected breakdown
  const getFilteredTrendData = () => {
    if (!selectedDetail) return []
    if (!selectedBreakdown) return selectedDetail.trendData
    
    // Find the breakdown item to get its multiplier based on change percentage
    const breakdownItem = selectedDetail.breakdown.find(b => b.label === selectedBreakdown)
    if (!breakdownItem) return selectedDetail.trendData
    
    // Create filtered data with region-specific values
    const breakdownIndex = selectedDetail.breakdown.findIndex(b => b.label === selectedBreakdown)
    const multipliers = [0.35, 0.28, 0.22, 0.15] // Proportional distribution
    const multiplier = multipliers[breakdownIndex] || 0.25
    
    return selectedDetail.trendData.map(item => ({
      ...item,
      value: +(item.value * multiplier).toFixed(2),
      target: item.target ? +(item.target * multiplier).toFixed(2) : undefined,
    }))
  }

  // Reset breakdown selection when KPI changes
  const handleKPISelect = (label: string) => {
    if (selectedKPI === label) {
      setSelectedKPI(null)
      setSelectedBreakdown(null)
    } else {
      setSelectedKPI(label)
      setSelectedBreakdown(null)
    }
  }

  const renderKPICard = (item: KPIData, index: number, borderColor?: string) => (
    <button
      key={index}
      onClick={() => handleKPISelect(item.label)}
      className={cn(
        "flex flex-col px-4 py-3 bg-card border rounded-md min-w-[110px]",
        "hover:border-accent/50 hover:bg-secondary/50 transition-all cursor-pointer text-left",
        selectedKPI === item.label 
          ? "border-accent bg-accent/10 ring-1 ring-accent/30" 
          : borderColor || "border-border"
      )}
    >
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
        {item.label}
      </span>
      <span className="text-lg font-semibold text-foreground font-mono">
        {item.value}
      </span>
      {item.change !== undefined && (
        <div className={cn("flex items-center gap-1 text-xs mt-1", getStatusColor(item.status))}>
          {getTrendIcon(item.change)}
          <span>{item.change > 0 ? "+" : ""}{item.change}%</span>
          {item.changeLabel && (
            <span className="text-muted-foreground">{item.changeLabel}</span>
          )}
        </div>
      )}
    </button>
  )

  return (
    <div className={cn("space-y-4", className)}>
      {/* Sections Layout */}
      {sections ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {sections.map((section, sectionIdx) => (
            <div 
              key={sectionIdx} 
              className={cn(
                "bg-card/50 border rounded-lg p-4",
                section.color || "border-border"
              )}
            >
              <div className="flex items-center gap-2 mb-3">
                {section.icon}
                <div>
                  <h3 className="text-sm font-medium text-foreground">{section.title}</h3>
                  {section.titleKo && (
                    <span className="text-[10px] text-muted-foreground">{section.titleKo}</span>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                {section.items.map((item, itemIdx) => (
                  <button
                    key={itemIdx}
                    onClick={() => handleKPISelect(item.label)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 bg-background/50 border rounded-md",
                      "hover:border-accent/50 hover:bg-secondary/30 transition-all cursor-pointer text-left",
                      selectedKPI === item.label 
                        ? "border-accent bg-accent/10 ring-1 ring-accent/30" 
                        : "border-border/50"
                    )}
                  >
                    <span className="text-xs text-muted-foreground">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground font-mono">
                        {item.value}
                      </span>
                      {item.change !== undefined && (
                        <span className={cn("text-xs flex items-center gap-0.5", getStatusColor(item.status))}>
                          {getTrendIcon(item.change)}
                          {item.change > 0 ? "+" : ""}{item.change}%
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : items ? (
        <div className="flex flex-wrap gap-2">
          {items.map((item, index) => renderKPICard(item, index))}
        </div>
      ) : null}

      {/* Detail Panel */}
      {selectedKPI && selectedDetail && (
        <Card className="bg-card border-border animate-in fade-in slide-in-from-top-2 duration-200">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  {selectedKPI}
                  <span className={cn(
                    "text-2xl font-mono",
                    selectedItem?.status === "positive" && "text-[var(--color-positive)]",
                    selectedItem?.status === "negative" && "text-[var(--color-negative)]",
                    selectedItem?.status === "warning" && "text-[var(--color-warning)]",
                  )}>
                    {selectedItem?.value}
                  </span>
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{selectedDetail.description}</p>
                {selectedDetail.formula && (
                  <p className="text-xs text-muted-foreground/70 mt-1 font-mono bg-secondary/30 px-2 py-1 rounded inline-block">
                    {selectedDetail.formula}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSelectedKPI(null)}
                className="p-1 hover:bg-secondary rounded transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Breakdown */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs uppercase tracking-wider text-muted-foreground">Breakdown</h4>
                  {selectedBreakdown && (
                    <button
                      onClick={() => setSelectedBreakdown(null)}
                      className="text-[10px] text-accent hover:underline"
                    >
                      Clear Filter
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  {selectedDetail.breakdown.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedBreakdown(selectedBreakdown === item.label ? null : item.label)}
                      className={cn(
                        "w-full flex items-center justify-between py-2 px-2 -mx-2 rounded-md border-b border-border/50 last:border-0 transition-all cursor-pointer text-left",
                        selectedBreakdown === item.label
                          ? "bg-accent/20 border-accent/30"
                          : "hover:bg-secondary/50"
                      )}
                    >
                      <span className={cn(
                        "text-sm",
                        selectedBreakdown === item.label ? "text-accent font-medium" : "text-foreground"
                      )}>{item.label}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-mono font-medium">{item.value}</span>
                        <span className={cn(
                          "text-xs flex items-center gap-1",
                          item.change > 0 ? "text-[var(--color-positive)]" : "text-[var(--color-negative)]"
                        )}>
                          {item.change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {item.change > 0 ? "+" : ""}{item.change}%
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Trend Chart */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs uppercase tracking-wider text-muted-foreground">
                    12-Month Trend
                    {selectedBreakdown && (
                      <span className="ml-2 text-accent font-medium normal-case">({selectedBreakdown})</span>
                    )}
                  </h4>
                </div>
                <div className="h-[160px] w-full overflow-hidden">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={getFilteredTrendData()} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="kpiGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={CHART_COLORS.primary} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={CHART_COLORS.primary} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} vertical={false} />
                      <XAxis 
                        dataKey="date" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} 
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: CHART_COLORS.axis, fontSize: 9 }} 
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1a1a1a",
                          border: "1px solid #333",
                          borderRadius: "6px",
                          fontSize: "11px",
                          color: "#e5e5e5",
                        }}
                      />
                      {getFilteredTrendData()[0]?.target !== undefined && (
                        <Area
                          type="monotone"
                          dataKey="target"
                          stroke={CHART_COLORS.secondary}
                          strokeWidth={1}
                          strokeDasharray="4 4"
                          fill="none"
                        />
                      )}
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke={CHART_COLORS.primary}
                        strokeWidth={2}
                        fill="url(#kpiGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Insights */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider text-muted-foreground">Key Insights</h4>
                <div className="space-y-2">
                  {selectedDetail.insights.map((insight, idx) => (
                    <div key={idx} className="flex gap-2 text-sm">
                      <Info className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{insight}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-border/50">
                  <h5 className="text-xs text-muted-foreground mb-2">Related KPIs</h5>
                  <div className="flex flex-wrap gap-1">
                    {selectedDetail.relatedKPIs.map((kpi, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedKPI(kpi)}
                        className="text-xs px-2 py-1 bg-secondary/50 hover:bg-accent/20 rounded transition-colors flex items-center gap-1"
                      >
                        {kpi}
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
