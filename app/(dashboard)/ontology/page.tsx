"use client"

import React from "react"

import { useState, useEffect, useRef, useCallback } from "react"
import { PortalHeader } from "@/components/portal/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Network,
  Search,
  Database,
  Calculator,
  ArrowRight,
  Link2,
  BookOpen,
  ChevronRight,
  GitBranch,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RotateCcw,
} from "lucide-react"

interface Entity {
  id: string
  name: string
  nameKo: string
  type: "entity" | "metric" | "dimension"
  description: string
  descriptionKo: string
  formula?: string
  source?: string
  relationships: string[]
  tags: string[]
}

// Graph node types for ontology visualization
interface GraphNode {
  id: string
  label: string
  labelKo: string
  category: "core" | "channel" | "service" | "process" | "equipment" | "customer" | "system" | "quality"
  x: number
  y: number
  size: number
}

interface GraphEdge {
  from: string
  to: string
  label: string
}

// Ontology graph data - 세탁 비즈니스 도메인 (확장된 관계 모델)
const graphNodes: GraphNode[] = [
  // ===== Core Entities (핵심 엔티티) =====
  { id: "cleanTopia", label: "CleanTopia", labelKo: "크린토피아", category: "core", x: 380, y: 300, size: 36 },
  { id: "hq", label: "Headquarters", labelKo: "본사", category: "core", x: 380, y: 420, size: 26 },
  { id: "franchise", label: "Franchisee", labelKo: "가맹점주", category: "core", x: 240, y: 240, size: 28 },
  { id: "factory", label: "Laundry Factory", labelKo: "세탁공장", category: "core", x: 520, y: 420, size: 24 },
  
  // ===== Store & Channel (점포 & 채널) =====
  { id: "store", label: "Store", labelKo: "점포", category: "channel", x: 160, y: 160, size: 26 },
  { id: "selfService", label: "Self-Service", labelKo: "셀프빨래방", category: "channel", x: 280, y: 120, size: 20 },
  { id: "deliveryChannel", label: "Delivery", labelKo: "배달채널", category: "channel", x: 400, y: 120, size: 20 },
  { id: "onlineApp", label: "Mobile App", labelKo: "모바일앱", category: "channel", x: 520, y: 140, size: 20 },
  { id: "region", label: "Region", labelKo: "지역", category: "channel", x: 80, y: 240, size: 18 },
  
  // ===== Customer (고객 관련) =====
  { id: "customer", label: "Customer", labelKo: "고객", category: "customer", x: 600, y: 240, size: 28 },
  { id: "b2cCustomer", label: "B2C Customer", labelKo: "개인고객", category: "customer", x: 680, y: 180, size: 22 },
  { id: "b2bCustomer", label: "B2B Customer", labelKo: "기업고객", category: "customer", x: 680, y: 300, size: 22 },
  { id: "membership", label: "Membership", labelKo: "멤버십", category: "customer", x: 720, y: 240, size: 18 },
  { id: "customerSegment", label: "Segment", labelKo: "고객세그먼트", category: "customer", x: 740, y: 140, size: 16 },
  
  // ===== Transaction (거래 관련) =====
  { id: "visit", label: "Visit", labelKo: "방문", category: "process", x: 440, y: 200, size: 24 },
  { id: "order", label: "Order", labelKo: "주문", category: "process", x: 320, y: 200, size: 24 },
  { id: "sales", label: "Sales", labelKo: "매출", category: "process", x: 200, y: 280, size: 26 },
  { id: "payment", label: "Payment", labelKo: "결제", category: "process", x: 120, y: 340, size: 20 },
  { id: "receipt", label: "Receipt", labelKo: "영수증", category: "process", x: 60, y: 400, size: 16 },
  
  // ===== Services (서비스) =====
  { id: "laundryService", label: "Laundry", labelKo: "물세탁", category: "service", x: 280, y: 360, size: 22 },
  { id: "dryClean", label: "Dry Cleaning", labelKo: "드라이클리닝", category: "service", x: 380, y: 500, size: 22 },
  { id: "specialClean", label: "Special Care", labelKo: "특수세탁", category: "service", x: 520, y: 500, size: 20 },
  { id: "repairService", label: "Repair", labelKo: "수선", category: "service", x: 200, y: 400, size: 18 },
  { id: "serviceItem", label: "Service Item", labelKo: "서비스항목", category: "service", x: 320, y: 440, size: 18 },
  { id: "pricing", label: "Pricing", labelKo: "가격정책", category: "service", x: 160, y: 440, size: 16 },
  
  // ===== Process (프로세스) =====
  { id: "receive", label: "Receive", labelKo: "접수", category: "process", x: 440, y: 360, size: 18 },
  { id: "sorting", label: "Sorting", labelKo: "분류", category: "process", x: 500, y: 340, size: 16 },
  { id: "wash", label: "Wash", labelKo: "세탁", category: "process", x: 600, y: 420, size: 20 },
  { id: "dry", label: "Dry", labelKo: "건조", category: "process", x: 660, y: 480, size: 18 },
  { id: "packaging", label: "Packaging", labelKo: "포장", category: "process", x: 600, y: 540, size: 16 },
  { id: "deliveryOut", label: "Delivery Out", labelKo: "출고", category: "process", x: 520, y: 580, size: 18 },
  
  // ===== Equipment (설비) =====
  { id: "washer", label: "Washer", labelKo: "세탁기", category: "equipment", x: 680, y: 380, size: 16 },
  { id: "dryer", label: "Dryer", labelKo: "건조기", category: "equipment", x: 740, y: 440, size: 16 },
  { id: "dryCleanMachine", label: "DC Machine", labelKo: "DC머신", category: "equipment", x: 440, y: 560, size: 14 },
  { id: "equipment", label: "Equipment", labelKo: "설비", category: "equipment", x: 740, y: 360, size: 18 },
  
  // ===== Systems (시스템) =====
  { id: "pos", label: "POS", labelKo: "POS", category: "system", x: 60, y: 300, size: 18 },
  { id: "crm", label: "CRM", labelKo: "CRM", category: "system", x: 640, y: 140, size: 18 },
  { id: "erp", label: "ERP", labelKo: "ERP", category: "system", x: 460, y: 480, size: 18 },
  { id: "inventorySystem", label: "Inventory", labelKo: "재고관리", category: "system", x: 640, y: 580, size: 16 },
  
  // ===== Quality & Metrics (품질 & 지표) =====
  { id: "qualityCheck", label: "QC", labelKo: "품질검사", category: "quality", x: 560, y: 600, size: 18 },
  { id: "satisfaction", label: "CSAT", labelKo: "고객만족도", category: "quality", x: 760, y: 200, size: 18 },
  { id: "visitFrequency", label: "Visit Freq", labelKo: "방문빈도", category: "quality", x: 540, y: 200, size: 16 },
  { id: "ltv", label: "LTV", labelKo: "고객생애가치", category: "quality", x: 760, y: 280, size: 16 },
  { id: "retention", label: "Retention", labelKo: "재방문율", category: "quality", x: 620, y: 200, size: 16 },
]

const graphEdges: GraphEdge[] = [
  // ===== Core Structure (핵심 구조) =====
  { from: "cleanTopia", to: "hq", label: "운영" },
  { from: "cleanTopia", to: "franchise", label: "계약" },
  { from: "cleanTopia", to: "factory", label: "보유" },
  { from: "hq", to: "franchise", label: "관리" },
  
  // ===== Franchise → Store (가맹점 → 점포) =====
  { from: "franchise", to: "store", label: "보유" },
  { from: "franchise", to: "selfService", label: "운영" },
  { from: "store", to: "region", label: "위치" },
  { from: "store", to: "deliveryChannel", label: "제공" },
  { from: "store", to: "onlineApp", label: "연동" },
  
  // ===== Store → Sales (점포 → 매출) =====
  { from: "store", to: "sales", label: "발생" },
  { from: "store", to: "order", label: "접수" },
  { from: "order", to: "sales", label: "생성" },
  { from: "sales", to: "payment", label: "결제" },
  { from: "payment", to: "receipt", label: "발행" },
  { from: "payment", to: "pos", label: "처리" },
  
  // ===== Customer → Visit → Store (고객 → 방문 → 점포) =====
  { from: "customer", to: "visit", label: "생성" },
  { from: "visit", to: "store", label: "대상" },
  { from: "visit", to: "order", label: "발생" },
  { from: "visit", to: "visitFrequency", label: "측정" },
  { from: "customer", to: "b2cCustomer", label: "유형" },
  { from: "customer", to: "b2bCustomer", label: "유형" },
  { from: "b2cCustomer", to: "membership", label: "가입" },
  { from: "customer", to: "customerSegment", label: "분류" },
  { from: "customer", to: "crm", label: "관리" },
  
  // ===== Order → Service (주문 → 서비스) =====
  { from: "order", to: "serviceItem", label: "포함" },
  { from: "serviceItem", to: "laundryService", label: "유형" },
  { from: "serviceItem", to: "dryClean", label: "유형" },
  { from: "serviceItem", to: "specialClean", label: "유형" },
  { from: "serviceItem", to: "repairService", label: "유형" },
  { from: "serviceItem", to: "pricing", label: "적용" },
  
  // ===== Service Process Flow (서비스 프로세스) =====
  { from: "order", to: "receive", label: "시작" },
  { from: "receive", to: "sorting", label: "다음" },
  { from: "sorting", to: "wash", label: "다음" },
  { from: "wash", to: "dry", label: "다음" },
  { from: "dry", to: "packaging", label: "다음" },
  { from: "packaging", to: "deliveryOut", label: "다음" },
  { from: "deliveryOut", to: "qualityCheck", label: "포함" },
  
  // ===== Factory & Equipment (공장 & 설비) =====
  { from: "factory", to: "wash", label: "처리" },
  { from: "factory", to: "dryClean", label: "처리" },
  { from: "factory", to: "equipment", label: "보유" },
  { from: "equipment", to: "washer", label: "포함" },
  { from: "equipment", to: "dryer", label: "포함" },
  { from: "wash", to: "washer", label: "사용" },
  { from: "dry", to: "dryer", label: "사용" },
  { from: "dryClean", to: "dryCleanMachine", label: "사용" },
  
  // ===== Systems Integration (시스템 연동) =====
  { from: "hq", to: "erp", label: "운영" },
  { from: "erp", to: "inventorySystem", label: "연동" },
  { from: "pos", to: "erp", label: "연동" },
  { from: "crm", to: "erp", label: "연동" },
  
  // ===== Quality & Metrics (품질 & 지표) =====
  { from: "customer", to: "satisfaction", label: "측정" },
  { from: "customer", to: "ltv", label: "계산" },
  { from: "visit", to: "retention", label: "측정" },
  { from: "retention", to: "ltv", label: "영향" },
  { from: "visitFrequency", to: "retention", label: "영향" },
  { from: "qualityCheck", to: "satisfaction", label: "영향" },
  { from: "membership", to: "ltv", label: "증가" },
]

const categoryColors: Record<string, { bg: string, border: string, text: string }> = {
  core: { bg: "#6366f1", border: "#818cf8", text: "#fff" },
  channel: { bg: "#ec4899", border: "#f472b6", text: "#fff" },
  service: { bg: "#8b5cf6", border: "#a78bfa", text: "#fff" },
  process: { bg: "#f59e0b", border: "#fbbf24", text: "#000" },
  equipment: { bg: "#84cc16", border: "#a3e635", text: "#000" },
  customer: { bg: "#06b6d4", border: "#22d3ee", text: "#fff" },
  system: { bg: "#14b8a6", border: "#2dd4bf", text: "#fff" },
  quality: { bg: "#ef4444", border: "#f87171", text: "#fff" },
}

const entities: Entity[] = [
  {
    id: "revenue",
    name: "Total Revenue",
    nameKo: "총 매출",
    type: "metric",
    description: "Sum of all revenue streams including F2F, O2O, and B2B channels",
    descriptionKo: "F2F, O2O, B2B 채널을 포함한 모든 매출 스트림의 합계",
    formula: "F2F Revenue + O2O Revenue + B2B Revenue",
    source: "ERP / Sales System",
    relationships: ["gross_margin", "store", "customer", "order"],
    tags: ["financial", "kpi", "executive"],
  },
  {
    id: "gross_margin",
    name: "Gross Margin",
    nameKo: "매출총이익률",
    type: "metric",
    description: "Percentage of revenue remaining after cost of goods sold",
    descriptionKo: "매출원가를 제외한 매출의 비율",
    formula: "(Revenue - COGS) / Revenue × 100",
    source: "ERP / Finance",
    relationships: ["revenue", "cogs", "contribution_margin"],
    tags: ["financial", "kpi", "profitability"],
  },
  {
    id: "sssg",
    name: "Same-Store Sales Growth",
    nameKo: "동일점포 매출성장률",
    type: "metric",
    description: "Year-over-year revenue growth for stores open 12+ months",
    descriptionKo: "12개월 이상 영업한 매장의 전년 대비 매출 성장률",
    formula: "(Current Period Revenue - Prior Period Revenue) / Prior Period Revenue × 100",
    source: "Sales System",
    relationships: ["store", "revenue", "region"],
    tags: ["operations", "kpi", "growth"],
  },
  {
    id: "store",
    name: "Store",
    nameKo: "매장",
    type: "entity",
    description: "Physical franchise location providing laundry services",
    descriptionKo: "세탁 서비스를 제공하는 물리적 가맹점 위치",
    source: "Master Data",
    relationships: ["region", "order", "customer", "revenue"],
    tags: ["master", "location", "f2f"],
  },
  {
    id: "customer",
    name: "Customer",
    nameKo: "고객",
    type: "entity",
    description: "Individual or business receiving laundry services",
    descriptionKo: "세탁 서비스를 이용하는 개인 또는 기업",
    source: "CRM",
    relationships: ["order", "store", "segment", "ltv"],
    tags: ["master", "crm"],
  },
  {
    id: "order",
    name: "Order",
    nameKo: "주문",
    type: "entity",
    description: "Single transaction for laundry services",
    descriptionKo: "세탁 서비스에 대한 단일 거래",
    source: "POS / App",
    relationships: ["customer", "store", "service", "revenue"],
    tags: ["transaction", "operational"],
  },
  {
    id: "capacity_util",
    name: "Capacity Utilization",
    nameKo: "설비가동률",
    type: "metric",
    description: "Percentage of available processing capacity being used",
    descriptionKo: "사용 가능한 처리 용량 대비 사용률",
    formula: "Actual Output / Maximum Capacity × 100",
    source: "Operations System",
    relationships: ["store", "equipment", "order"],
    tags: ["operations", "kpi", "efficiency"],
  },
  {
    id: "retention",
    name: "Customer Retention Rate",
    nameKo: "고객유지율",
    type: "metric",
    description: "Percentage of customers who continue using services over time",
    descriptionKo: "일정 기간 동안 서비스를 계속 이용하는 고객의 비율",
    formula: "(Customers at End - New Customers) / Customers at Start × 100",
    source: "CRM",
    relationships: ["customer", "churn", "ltv"],
    tags: ["crm", "kpi", "loyalty"],
  },
  {
    id: "region",
    name: "Region",
    nameKo: "지역",
    type: "dimension",
    description: "Geographic grouping of stores for management purposes",
    descriptionKo: "관리 목적을 위한 매장의 지리적 그룹",
    source: "Master Data",
    relationships: ["store", "revenue", "customer"],
    tags: ["master", "geography"],
  },
  {
    id: "ltv",
    name: "Customer Lifetime Value",
    nameKo: "고객생애가치",
    type: "metric",
    description: "Predicted total revenue from a customer over their relationship",
    descriptionKo: "고객과의 관계 기간 동안 예상되는 총 매출",
    formula: "Avg Order Value × Order Frequency × Customer Lifespan",
    source: "Analytics",
    relationships: ["customer", "revenue", "retention"],
    tags: ["analytics", "kpi", "crm"],
  },
]

const relationships = [
  { from: "revenue", to: "store", label: "generated by" },
  { from: "revenue", to: "customer", label: "paid by" },
  { from: "order", to: "customer", label: "placed by" },
  { from: "order", to: "store", label: "fulfilled at" },
  { from: "store", to: "region", label: "located in" },
  { from: "customer", to: "ltv", label: "has metric" },
  { from: "retention", to: "customer", label: "measures" },
  { from: "sssg", to: "store", label: "measures" },
  { from: "capacity_util", to: "store", label: "measures" },
]

// Physics simulation node type
interface SimNode extends GraphNode {
  vx: number
  vy: number
  fx: number | null
  fy: number | null
}

// Ontology Graph Component with Force-Directed Layout
function OntologyGraph({ onNodeSelect }: { onNodeSelect?: (nodeId: string) => void }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const animationRef = useRef<number | null>(null)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const [draggedNode, setDraggedNode] = useState<string | null>(null)
  const [nodes, setNodes] = useState<SimNode[]>(() => 
    graphNodes.map(n => ({ ...n, vx: 0, vy: 0, fx: null, fy: null }))
  )

  // Physics simulation parameters
  const SPRING_LENGTH = 100
  const SPRING_STRENGTH = 0.03
  const REPULSION_STRENGTH = 2000
  const DAMPING = 0.85
  const CENTER_GRAVITY = 0.01
  const CENTER_X = 380
  const CENTER_Y = 320

  // Force-directed simulation
  const simulate = useCallback(() => {
    setNodes(prevNodes => {
      const newNodes = prevNodes.map(node => ({ ...node }))
      
      // Apply forces
      for (let i = 0; i < newNodes.length; i++) {
        const node = newNodes[i]
        
        // Skip if node is being dragged
        if (node.fx !== null && node.fy !== null) {
          node.x = node.fx
          node.y = node.fy
          node.vx = 0
          node.vy = 0
          continue
        }

        let fx = 0
        let fy = 0

        // Repulsion from other nodes
        for (let j = 0; j < newNodes.length; j++) {
          if (i === j) continue
          const other = newNodes[j]
          const dx = node.x - other.x
          const dy = node.y - other.y
          const dist = Math.sqrt(dx * dx + dy * dy) || 1
          const force = REPULSION_STRENGTH / (dist * dist)
          fx += (dx / dist) * force
          fy += (dy / dist) * force
        }

        // Spring forces from edges
        graphEdges.forEach(edge => {
          let other: SimNode | undefined
          if (edge.from === node.id) {
            other = newNodes.find(n => n.id === edge.to)
          } else if (edge.to === node.id) {
            other = newNodes.find(n => n.id === edge.from)
          }
          if (other) {
            const dx = other.x - node.x
            const dy = other.y - node.y
            const dist = Math.sqrt(dx * dx + dy * dy) || 1
            const displacement = dist - SPRING_LENGTH
            const force = displacement * SPRING_STRENGTH
            fx += (dx / dist) * force
            fy += (dy / dist) * force
          }
        })

        // Center gravity
        fx += (CENTER_X - node.x) * CENTER_GRAVITY
        fy += (CENTER_Y - node.y) * CENTER_GRAVITY

        // Update velocity with damping
        node.vx = (node.vx + fx) * DAMPING
        node.vy = (node.vy + fy) * DAMPING

        // Update position
        node.x += node.vx
        node.y += node.vy

        // Boundary constraints
        node.x = Math.max(50, Math.min(700, node.x))
        node.y = Math.max(50, Math.min(600, node.y))
      }

      return newNodes
    })
  }, [])

  // Run simulation loop
  useEffect(() => {
    const loop = () => {
      simulate()
      animationRef.current = requestAnimationFrame(loop)
    }
    animationRef.current = requestAnimationFrame(loop)
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [simulate])

  // Canvas panning
  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as SVGElement
    if (target === svgRef.current || target.tagName === 'rect') {
      setIsPanning(true)
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPan({ x: e.clientX - panStart.x, y: e.clientY - panStart.y })
    }
    
    if (draggedNode) {
      const svg = svgRef.current
      if (!svg) return
      const rect = svg.getBoundingClientRect()
      const x = (e.clientX - rect.left - pan.x) / zoom
      const y = (e.clientY - rect.top - pan.y) / zoom
      
      setNodes(prev => prev.map(n => 
        n.id === draggedNode ? { ...n, fx: x, fy: y, x, y } : n
      ))
    }
  }

  const handleMouseUp = () => {
    setIsPanning(false)
    if (draggedNode) {
      // Release the node - give it a small velocity based on recent movement
      setNodes(prev => prev.map(n => 
        n.id === draggedNode ? { ...n, fx: null, fy: null } : n
      ))
      setDraggedNode(null)
    }
  }

  // Node dragging
  const handleNodeMouseDown = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation()
    setDraggedNode(nodeId)
    
    const svg = svgRef.current
    if (!svg) return
    const rect = svg.getBoundingClientRect()
    const x = (e.clientX - rect.left - pan.x) / zoom
    const y = (e.clientY - rect.top - pan.y) / zoom
    
    setNodes(prev => prev.map(n => 
      n.id === nodeId ? { ...n, fx: x, fy: y } : n
    ))
  }

  const handleZoom = (delta: number) => {
    setZoom(prev => Math.max(0.3, Math.min(2, prev + delta)))
  }

  const handleReset = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
    // Reset nodes to original positions
    setNodes(graphNodes.map(n => ({ ...n, vx: 0, vy: 0, fx: null, fy: null })))
  }

  const handleNodeClick = (nodeId: string) => {
    if (!draggedNode) {
      setSelectedNode(nodeId)
      onNodeSelect?.(nodeId)
    }
  }

  // Get connected edges for highlighting
  const getConnectedEdges = (nodeId: string | null) => {
    if (!nodeId) return new Set<string>()
    const connected = new Set<string>()
    graphEdges.forEach(edge => {
      if (edge.from === nodeId || edge.to === nodeId) {
        connected.add(`${edge.from}-${edge.to}`)
      }
    })
    return connected
  }

  const getConnectedNodes = (nodeId: string | null) => {
    if (!nodeId) return new Set<string>()
    const connected = new Set<string>([nodeId])
    graphEdges.forEach(edge => {
      if (edge.from === nodeId) connected.add(edge.to)
      if (edge.to === nodeId) connected.add(edge.from)
    })
    return connected
  }

  const activeNode = hoveredNode || selectedNode
  const connectedEdges = getConnectedEdges(activeNode)
  const connectedNodes = getConnectedNodes(activeNode)

  return (
    <Card className="bg-card border-border h-full flex flex-col">
      <CardHeader className="pb-2 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Network className="w-4 h-4 text-accent" />
            <CardTitle className="text-sm font-medium">Knowledge Graph</CardTitle>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleZoom(0.2)}>
              <ZoomIn className="w-3.5 h-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleZoom(-0.2)}>
              <ZoomOut className="w-3.5 h-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleReset}>
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
        {/* Legend */}
        <div className="flex flex-wrap gap-2 mt-2">
          {Object.entries(categoryColors).map(([key, colors]) => (
            <div key={key} className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colors.bg }} />
              <span className="text-[10px] text-muted-foreground capitalize">{key}</span>
            </div>
          ))}
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <svg
          ref={svgRef}
          className="w-full h-full cursor-grab active:cursor-grabbing"
          style={{ background: "#0a0a0f" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <defs>
            {/* Glow filters */}
            {Object.entries(categoryColors).map(([key, colors]) => (
              <filter key={key} id={`glow-${key}`} x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feFlood floodColor={colors.border} floodOpacity="0.5" result="glowColor" />
                <feComposite in="glowColor" in2="coloredBlur" operator="in" result="softGlow" />
                <feMerge>
                  <feMergeNode in="softGlow" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            ))}
            {/* Arrow markers */}
            <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="6" refY="2" orient="auto">
              <polygon points="0 0, 6 2, 0 4" fill="#666" />
            </marker>
            <marker id="arrowhead-active" markerWidth="6" markerHeight="4" refX="6" refY="2" orient="auto">
              <polygon points="0 0, 6 2, 0 4" fill="#22d3ee" />
            </marker>
          </defs>

          <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
            {/* Edges */}
            {graphEdges.map((edge, idx) => {
              const fromNode = nodes.find(n => n.id === edge.from)
              const toNode = nodes.find(n => n.id === edge.to)
              if (!fromNode || !toNode) return null

              const isConnected = connectedEdges.has(`${edge.from}-${edge.to}`)
              const opacity = activeNode ? (isConnected ? 1 : 0.15) : 0.4

              // Calculate edge path with curve
              const dx = toNode.x - fromNode.x
              const dy = toNode.y - fromNode.y
              const dist = Math.sqrt(dx * dx + dy * dy) || 1
              
              // Offset from node center to edge
              const fromOffset = fromNode.size + 4
              const toOffset = toNode.size + 8
              
              const startX = fromNode.x + (dx / dist) * fromOffset
              const startY = fromNode.y + (dy / dist) * fromOffset
              const endX = toNode.x - (dx / dist) * toOffset
              const endY = toNode.y - (dy / dist) * toOffset

              // Control point for curve
              const midX = (startX + endX) / 2
              const midY = (startY + endY) / 2
              const perpX = -(endY - startY) * 0.1
              const perpY = (endX - startX) * 0.1

              return (
                <g key={idx} style={{ opacity }}>
                  <path
                    d={`M ${startX} ${startY} Q ${midX + perpX} ${midY + perpY} ${endX} ${endY}`}
                    fill="none"
                    stroke={isConnected ? "#22d3ee" : "#444"}
                    strokeWidth={isConnected ? 1.5 : 1}
                    markerEnd={isConnected ? "url(#arrowhead-active)" : "url(#arrowhead)"}
                  />
                  {/* Edge label */}
                  <text
                    x={midX + perpX * 0.5}
                    y={midY + perpY * 0.5}
                    fill={isConnected ? "#22d3ee" : "#666"}
                    fontSize="8"
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {edge.label}
                  </text>
                </g>
              )
            })}

            {/* Nodes */}
            {nodes.map(node => {
              const colors = categoryColors[node.category]
              const isConnected = connectedNodes.has(node.id)
              const isActive = node.id === activeNode
              const isDragging = node.id === draggedNode
              const opacity = activeNode ? (isConnected ? 1 : 0.3) : 1

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  style={{ 
                    cursor: isDragging ? "grabbing" : "grab", 
                    opacity,
                  }}
                  onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
                  onClick={() => handleNodeClick(node.id)}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  {/* Outer glow ring */}
                  <circle
                    r={node.size + 4}
                    fill="transparent"
                    stroke={isDragging ? "#22d3ee" : colors.border}
                    strokeWidth={isActive || isDragging ? 3 : 1}
                    strokeOpacity={isActive || isDragging ? 0.8 : 0.3}
                    filter={isActive ? `url(#glow-${node.category})` : undefined}
                  />
                  {/* Main circle */}
                  <circle
                    r={node.size}
                    fill={colors.bg}
                    stroke={isDragging ? "#22d3ee" : colors.border}
                    strokeWidth={isDragging ? 3 : 2}
                  />
                  {/* Label */}
                  <text
                    y={node.size + 12}
                    fill="#e5e5e5"
                    fontSize="9"
                    textAnchor="middle"
                    fontWeight="500"
                    style={{ pointerEvents: "none" }}
                  >
                    {node.labelKo}
                  </text>
                </g>
              )
            })}
          </g>
        </svg>
      </CardContent>
    </Card>
  )
}

export default function OntologyPage() {
  const [search, setSearch] = useState("")
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(entities[0])
  const [activeTab, setActiveTab] = useState("all")
  const [viewMode, setViewMode] = useState<"catalog" | "graph">("graph")

  const filteredEntities = entities.filter((e) => {
    const matchesSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.nameKo.includes(search) ||
      e.description.toLowerCase().includes(search.toLowerCase())
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "metrics" && e.type === "metric") ||
      (activeTab === "entities" && e.type === "entity") ||
      (activeTab === "dimensions" && e.type === "dimension")
    return matchesSearch && matchesTab
  })

  const getTypeConfig = (type: string) => {
    switch (type) {
      case "metric":
        return {
          icon: Calculator,
          color: "bg-[var(--color-info)]/10 text-[var(--color-info)] border-[var(--color-info)]/20",
        }
      case "entity":
        return {
          icon: Database,
          color: "bg-[var(--color-positive)]/10 text-[var(--color-positive)] border-[var(--color-positive)]/20",
        }
      case "dimension":
        return {
          icon: GitBranch,
          color: "bg-[var(--color-warning)]/10 text-[var(--color-warning)] border-[var(--color-warning)]/20",
        }
      default:
        return { icon: Database, color: "bg-secondary text-muted-foreground" }
    }
  }

  return (
    <div className="min-h-screen">
      <PortalHeader title="Ontology & KPI Dictionary" subtitle="Data definitions, relationships, and business glossary" />

      <div className="p-6 space-y-6">
        {/* View Toggle */}
        <div className="flex items-center justify-between">
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "catalog" | "graph")}>
            <TabsList className="bg-secondary/50">
              <TabsTrigger value="graph" className="text-xs gap-2">
                <Network className="w-3 h-3" /> Knowledge Graph
              </TabsTrigger>
              <TabsTrigger value="catalog" className="text-xs gap-2">
                <Database className="w-3 h-3" /> Data Catalog
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Graph View */}
        {viewMode === "graph" && (
          <div className="h-[calc(100vh-240px)]">
            <OntologyGraph />
          </div>
        )}

        {/* Catalog View */}
        {viewMode === "catalog" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-240px)]">
            {/* Entity List */}
            <Card className="bg-card border-border overflow-hidden flex flex-col">
              <CardHeader className="pb-3 shrink-0">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Network className="w-4 h-4 text-accent" />
                  Data Catalog
                </CardTitle>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search entities, metrics..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 bg-secondary border-border"
                  />
                </div>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-3">
                  <TabsList className="w-full h-8">
                    <TabsTrigger value="all" className="text-xs flex-1 h-7">
                      All
                    </TabsTrigger>
                    <TabsTrigger value="metrics" className="text-xs flex-1 h-7">
                      Metrics
                    </TabsTrigger>
                    <TabsTrigger value="entities" className="text-xs flex-1 h-7">
                      Entities
                    </TabsTrigger>
                    <TabsTrigger value="dimensions" className="text-xs flex-1 h-7">
                      Dimensions
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardHeader>
              <CardContent className="pt-0 flex-1 overflow-y-auto">
                <div className="space-y-1">
                  {filteredEntities.map((entity) => {
                    const config = getTypeConfig(entity.type)
                    const Icon = config.icon
                    return (
                      <button
                        key={entity.id}
                        onClick={() => setSelectedEntity(entity)}
                        className={cn(
                          "w-full flex items-center gap-3 p-3 rounded-md transition-colors text-left",
                          selectedEntity?.id === entity.id
                            ? "bg-accent/10 border border-accent/30"
                            : "hover:bg-secondary/50"
                        )}
                      >
                        <div className={cn("p-1.5 rounded", config.color)}>
                          <Icon className="w-3 h-3" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{entity.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{entity.nameKo}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Entity Details */}
            <Card className="bg-card border-border lg:col-span-2 overflow-hidden flex flex-col">
              {selectedEntity ? (
                <>
                  <CardHeader className="pb-3 shrink-0 border-b border-border">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-lg">{selectedEntity.name}</CardTitle>
                          <Badge
                            variant="outline"
                            className={cn("text-[10px]", getTypeConfig(selectedEntity.type).color)}
                          >
                            {selectedEntity.type}
                          </Badge>
                        </div>
                        <CardDescription className="text-sm">{selectedEntity.nameKo}</CardDescription>
                      </div>
                      <div className="flex gap-1">
                        {selectedEntity.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-[10px]">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4 flex-1 overflow-y-auto space-y-6">
                    {/* Description */}
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-2">
                        <BookOpen className="w-3 h-3" />
                        Definition
                      </h4>
                      <p className="text-sm text-foreground">{selectedEntity.description}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {selectedEntity.descriptionKo}
                      </p>
                    </div>

                    {/* Formula */}
                    {selectedEntity.formula && (
                      <div>
                        <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-2">
                          <Calculator className="w-3 h-3" />
                          Formula
                        </h4>
                        <div className="p-3 rounded-md bg-secondary/50 border border-border font-mono text-sm">
                          {selectedEntity.formula}
                        </div>
                      </div>
                    )}

                    {/* Source */}
                    {selectedEntity.source && (
                      <div>
                        <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-2">
                          <Database className="w-3 h-3" />
                          Data Source
                        </h4>
                        <Badge variant="outline" className="text-xs">
                          {selectedEntity.source}
                        </Badge>
                      </div>
                    )}

                    {/* Relationships */}
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-2">
                        <Link2 className="w-3 h-3" />
                        Relationships
                      </h4>
                      <div className="space-y-2">
                        {relationships
                          .filter(
                            (r) => r.from === selectedEntity.id || r.to === selectedEntity.id
                          )
                          .map((rel, i) => {
                            const isFrom = rel.from === selectedEntity.id
                            const targetId = isFrom ? rel.to : rel.from
                            const target = entities.find((e) => e.id === targetId)
                            if (!target) return null
                            const config = getTypeConfig(target.type)
                            const Icon = config.icon

                            return (
                              <button
                                key={i}
                                onClick={() => setSelectedEntity(target)}
                                className="w-full flex items-center gap-3 p-2 rounded-md bg-secondary/30 hover:bg-secondary/50 transition-colors text-left"
                              >
                                <div className={cn("p-1 rounded", config.color)}>
                                  <Icon className="w-3 h-3" />
                                </div>
                                <span className="text-xs text-muted-foreground">
                                  {isFrom ? rel.label : `${rel.label} (inverse)`}
                                </span>
                                <ArrowRight className="w-3 h-3 text-muted-foreground" />
                                <span className="text-sm font-medium">{target.name}</span>
                              </button>
                            )
                          })}
                      </div>
                    </div>

                    {/* Related Entities */}
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                        Related Entities
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedEntity.relationships.map((relId) => {
                          const related = entities.find((e) => e.id === relId)
                          if (!related) return null
                          const config = getTypeConfig(related.type)
                          return (
                            <button
                              key={relId}
                              onClick={() => setSelectedEntity(related)}
                              className={cn(
                                "px-2 py-1 rounded text-xs border transition-colors hover:opacity-80",
                                config.color
                              )}
                            >
                              {related.name}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </CardContent>
                </>
              ) : (
                <CardContent className="flex-1 flex items-center justify-center">
                  <p className="text-muted-foreground text-sm">
                    Select an entity to view details
                  </p>
                </CardContent>
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
