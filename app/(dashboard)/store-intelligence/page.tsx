"use client"

import React from "react"

import { useState, useRef, useEffect, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import maplibregl from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"
import {
  MapPin,
  Store,
  AlertTriangle,
  X,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Layers,
  Target,
  Users,
  BarChart3,
  Zap,
  Gift,
  ZoomIn,
  ZoomOut,
  Navigation,
  Search,
  Filter,
  List,
  Map as MapIcon,
} from "lucide-react"

// Store data
const stores = [
  {
    id: "sinchon",
    name: "신촌점",
    type: "직영",
    region: "서울 서대문구",
    address: "서울 서대문구 신촌로 112",
    openDate: "2019-03-15",
    area: "42㎡",
    employees: 3,
    status: "critical",
    revenue: 1680,
    revenueChange: -32,
    orders: 312,
    ordersChange: -28,
    aov: 5380,
    aovChange: -5,
    returnRate: 62,
    returnChange: -8,
    lat: 37.5585,
    lng: 126.9368,
  },
  {
    id: "gangnam",
    name: "강남점",
    type: "직영",
    region: "서울 강남구",
    address: "서울 강남구 테헤란로 123",
    openDate: "2018-06-20",
    area: "55㎡",
    employees: 4,
    status: "normal",
    revenue: 3240,
    revenueChange: 12,
    orders: 520,
    ordersChange: 8,
    aov: 6230,
    aovChange: 3,
    returnRate: 78,
    returnChange: 2,
    lat: 37.5012,
    lng: 127.0396,
  },
  {
    id: "bundang",
    name: "분당점",
    type: "가맹",
    region: "경기 성남시",
    address: "경기 성남시 분당구 정자로 45",
    openDate: "2020-01-10",
    area: "38㎡",
    employees: 2,
    status: "warning",
    revenue: 2150,
    revenueChange: -8,
    orders: 380,
    ordersChange: -5,
    aov: 5660,
    aovChange: -2,
    returnRate: 71,
    returnChange: -3,
    lat: 37.3595,
    lng: 127.1052,
  },
  {
    id: "hongdae",
    name: "홍대점",
    type: "직영",
    region: "서울 마포구",
    address: "서울 마포구 와우산로 94",
    openDate: "2019-09-01",
    area: "48㎡",
    employees: 3,
    status: "normal",
    revenue: 2890,
    revenueChange: 5,
    orders: 445,
    ordersChange: 3,
    aov: 6495,
    aovChange: 2,
    returnRate: 75,
    returnChange: 1,
    lat: 37.5563,
    lng: 126.9236,
  },
]

// Alerts data
const alerts = [
  {
    id: 1,
    storeId: "sinchon",
    storeName: "신촌점",
    title: "영업량 급감 감지",
    description: "예측 대비 실제 매출 −32% 이탈. 최근 2주 연속 하락 추세. 인근 경쟁점 신규 오픈 영향 추정.",
    severity: "urgent",
    time: "2025-02-04 09:15:22 KST",
    model: "Revenue Anomaly Model",
  },
  {
    id: 2,
    storeId: "bundang",
    storeName: "분당점",
    title: "B2B 고객 이탈 신호",
    description: "주요 B2B 고객 3곳 주문 주기 40% 이상 증가. 재계약 리스크.",
    severity: "warning",
    time: "2025-02-04 08:30:10 KST",
    model: "Churn Prediction Model",
  },
]

// AI Recommended Actions
const aiActions = [
  {
    id: 1,
    type: "promo",
    icon: Gift,
    priority: "high",
    title: "긴급 프로모션 배포",
    summary: "신촌 상권 1인가구 타겟 할인 쿠폰 발송으로 이탈 고객 즉시 회수",
    impact: "+₩180만/월",
    timeframe: "즉시 실행",
    cost: "₩45만",
    subActions: [
      { name: "30% 할인 쿠폰 발송", desc: "이탈 위험 고객 312명 대상", status: "ready" },
      { name: "첫 주문 무료 배송", desc: "신규 가입자 대상 7일간", status: "ready" },
      { name: "리텐션 SMS 발송", desc: "30일 미방문 고객 대상", status: "ready" },
    ],
  },
  {
    id: 2,
    type: "retention",
    icon: Users,
    priority: "high",
    title: "B2B 고객 긴급 미팅",
    summary: "(주)신촌호텔 등 이탈 신호 B2B 고객 3곳 방문 미팅 예약",
    impact: "+₩320만/월",
    timeframe: "이번 주 내",
    cost: "영업비용",
    subActions: [
      { name: "(주)신촌호텔 미팅", desc: "계약 갱신 협의, 특별 조건 제안", status: "ready" },
      { name: "연세의료원 미팅", desc: "서비스 불만 청취, 개선안 제시", status: "ready" },
      { name: "신촌세브란스 미팅", desc: "계약 확대 협의", status: "ready" },
    ],
  },
  {
    id: 3,
    type: "premium",
    icon: Sparkles,
    priority: "medium",
    title: "프리미엄 서비스 도입",
    summary: "명품케어, 구독 모델 등 경쟁사 차별화 서비스 런칭",
    impact: "+₩250만/월",
    timeframe: "2주 내",
    cost: "₩120만",
    subActions: [
      { name: "명품케어 서비스 출시", desc: "고가 의류 특수 세탁 서비스", status: "ready" },
      { name: "월정액 구독 모델", desc: "₩39,000/월 무제한 세탁", status: "ready" },
      { name: "당일 배송 서비스", desc: "프리미엄 고객 대상", status: "ready" },
    ],
  },
  {
    id: 4,
    type: "optimize",
    icon: Zap,
    priority: "medium",
    title: "운영 효율화",
    summary: "피크타임 인력 재배치 및 자동화 설비 투자로 비용 절감",
    impact: "−₩80만/월",
    timeframe: "1개월 내",
    cost: "₩200만",
    subActions: [
      { name: "피크타임 분석", desc: "시간대별 인력 최적화", status: "ready" },
      { name: "자동 분류기 도입", desc: "세탁물 자동 분류 시스템", status: "ready" },
    ],
  },
]

const typeColors: Record<string, string> = {
  promo: "bg-yellow-500/10 border-yellow-500/20",
  retention: "bg-cyan-500/10 border-cyan-500/20",
  premium: "bg-purple-500/10 border-purple-500/20",
  optimize: "bg-green-500/10 border-green-500/20",
  safety: "bg-red-500/10 border-red-500/20",
  quality: "bg-blue-500/10 border-blue-500/20",
}

const typeIconColors: Record<string, string> = {
  promo: "text-yellow-500",
  retention: "text-cyan-500",
  premium: "text-purple-500",
  optimize: "text-green-500",
  safety: "text-red-500",
  quality: "text-blue-500",
}

// Map boundaries (Seoul metropolitan area)
const MAP_BOUNDS = {
  minLat: 37.2,
  maxLat: 37.7,
  minLng: 126.7,
  maxLng: 127.3,
}

// Competitor stores data
const competitors = [
  { id: "comp1", name: "세탁특공대 신촌점", lat: 37.555, lng: 126.942, isNew: true },
  { id: "comp2", name: "워시엔조이 강남점", lat: 37.498, lng: 127.035 },
  { id: "comp3", name: "크린업 분당점", lat: 37.362, lng: 127.112 },
  { id: "comp4", name: "세탁특공대 홍대점", lat: 37.552, lng: 126.918 },
]

export default function StoreIntelligencePage() {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markersRef = useRef<maplibregl.Marker[]>([])
  const competitorMarkersRef = useRef<maplibregl.Marker[]>([])
  const [selectedStore, setSelectedStore] = useState<typeof stores[0] | null>(stores[0])
  const [expandedActions, setExpandedActions] = useState<number[]>([1])
  const [viewMode, setViewMode] = useState<"map" | "list">("map")
  const [searchQuery, setSearchQuery] = useState("")
  const [showLayerPanel, setShowLayerPanel] = useState(true)
  const [layers, setLayers] = useState({
    stores: true,
    income: true,
    competitor: true,
    customer: false,
    radius: true,
  })
  const [hoveredStore, setHoveredStore] = useState<string | null>(null)
  const [dismissedAlerts, setDismissedAlerts] = useState<number[]>([])

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        sources: {
          "raster-tiles": {
            type: "raster",
            tiles: [
              "https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            ],
            tileSize: 256,
            attribution: "© OpenStreetMap contributors"
          }
        },
        layers: [
          {
            id: "simple-tiles",
            type: "raster",
            source: "raster-tiles",
            minzoom: 0,
            maxzoom: 22
          }
        ]
      },
      center: [127.0, 37.5], // Seoul center
      zoom: 11,
      pitch: 0,
      bearing: 0
    })
    
    // Dark mode styling
    map.on("load", () => {
      map.setPaintProperty("simple-tiles", "raster-opacity", 0.7)
      
      // Add radius circles layer
      if (!map.getSource("store-radius")) {
        map.addSource("store-radius", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: stores.map(store => ({
              type: "Feature",
              geometry: {
                type: "Point",
                coordinates: [store.lng, store.lat]
              },
              properties: {
                id: store.id
              }
            }))
          }
        })

        map.addLayer({
          id: "store-radius-circles",
          type: "circle",
          source: "store-radius",
          paint: {
            // Use exponential interpolation to maintain constant ground distance
            // As zoom increases, radius must increase exponentially to represent same ground distance
            // Zoom level +1 = map scale doubles, so radius must double (base 2 exponential)
            "circle-radius": [
              "interpolate",
              ["exponential", 2], // Base 2: each zoom level doubles the radius
              ["zoom"],
              8, 2.5,     // zoom 8: 2.5px (2x of 1.25px)
              9, 5,       // zoom 9: 5px (2x)
              10, 10,     // zoom 10: 10px (2x)
              11, 20,     // zoom 11: 20px (base, 2x of 10px)
              12, 40,     // zoom 12: 40px (2x)
              13, 80,     // zoom 13: 80px (2x)
              14, 160,    // zoom 14: 160px (2x)
              15, 320,    // zoom 15: 320px (2x)
              16, 640,    // zoom 16: 640px (2x)
              17, 1280,   // zoom 17: 1280px (2x)
              18, 2560    // zoom 18: 2560px (2x)
            ],
            "circle-color": "#06b6d4",
            "circle-opacity": 0.2,
            "circle-stroke-width": [
              "interpolate",
              ["exponential", 2],
              ["zoom"],
              8, 0.5,
              16, 2,
              18, 4
            ],
            "circle-stroke-color": "#06b6d4",
            "circle-stroke-opacity": 0.5
          }
        })
      }
    })

    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  // Update radius circles visibility
  useEffect(() => {
    if (!mapRef.current) return
    const map = mapRef.current
    
    if (map.getLayer("store-radius-circles")) {
      if (layers.radius) {
        map.setLayoutProperty("store-radius-circles", "visibility", "visible")
      } else {
        map.setLayoutProperty("store-radius-circles", "visibility", "none")
      }
    }
  }, [layers.radius])

  // Update markers when stores or layers change
  useEffect(() => {
    if (!mapRef.current) return

    const map = mapRef.current

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove())
    markersRef.current = []

    if (!layers.stores) return

    // Add store markers
    stores.forEach(store => {
      const statusColor = store.status === "critical" 
        ? "#ef4444" 
        : store.status === "warning" 
          ? "#f97316" 
          : "#3b82f6"

      const isSelected = selectedStore?.id === store.id
      const isHovered = hoveredStore === store.id

      // Create marker container - fixed size to prevent position drift
      // Use transform to perfectly center the marker on coordinates
      const el = document.createElement("div")
      el.className = "store-marker"
      el.style.cursor = "pointer"
      el.style.position = "absolute"
      el.style.width = "44px"
      el.style.height = "44px"
      el.style.overflow = "visible"
      el.style.pointerEvents = "auto"
      el.style.margin = "0"
      el.style.padding = "0"
      el.style.boxSizing = "border-box"
      el.style.transform = "translate(-50%, -50%)" // Perfect center alignment
      
      // Create marker circle - this is the actual marker that should be centered
      const markerCircle = document.createElement("div")
      markerCircle.style.width = "44px"
      markerCircle.style.height = "44px"
      markerCircle.style.borderRadius = "50%"
      markerCircle.style.background = "#1a1d21"
      markerCircle.style.border = `${isSelected ? "4px" : "3px"} solid ${statusColor}`
      markerCircle.style.display = "flex"
      markerCircle.style.alignItems = "center"
      markerCircle.style.justifyContent = "center"
      markerCircle.style.boxShadow = isSelected || isHovered 
        ? `0 0 12px ${statusColor}` 
        : "0 2px 8px rgba(0,0,0,0.3)"
      markerCircle.style.transition = "transform 0.2s, box-shadow 0.2s"
      markerCircle.style.transformOrigin = "center center"
      markerCircle.style.position = "absolute"
      markerCircle.style.left = "0"
      markerCircle.style.top = "0"
      markerCircle.style.margin = "0"
      markerCircle.style.padding = "0"
      
      if (store.status !== "normal") {
        markerCircle.style.animation = "pulse 2s infinite"
      }

      const innerCircle = document.createElement("div")
      innerCircle.style.width = "28px"
      innerCircle.style.height = "28px"
      innerCircle.style.borderRadius = "50%"
      innerCircle.style.background = statusColor
      innerCircle.style.opacity = "0.2"
      
      const badge = document.createElement("div")
      badge.style.position = "absolute"
      badge.style.top = "-2px"
      badge.style.right = "-2px"
      badge.style.background = store.revenueChange < 0 ? "#ef4444" : "#22c55e"
      badge.style.color = "white"
      badge.style.fontSize = "9px"
      badge.style.fontWeight = "bold"
      badge.style.padding = "2px 4px"
      badge.style.borderRadius = "4px"
      badge.style.whiteSpace = "nowrap"
      badge.style.zIndex = "10"
      badge.textContent = `${store.revenueChange > 0 ? "+" : ""}${store.revenueChange}%`
      
      markerCircle.appendChild(innerCircle)
      markerCircle.appendChild(badge)
      el.appendChild(markerCircle)

      // Label positioned below marker, outside the container bounds
      const label = document.createElement("div")
      label.style.position = "absolute"
      label.style.top = "48px" // Below the 44px container
      label.style.left = "50%"
      label.style.transform = "translateX(-50%)"
      label.style.background = "#1a1d21"
      label.style.color = "#e5e5e5"
      label.style.padding = "4px 8px"
      label.style.borderRadius = "4px"
      label.style.fontSize = "11px"
      label.style.fontWeight = "600"
      label.style.whiteSpace = "nowrap"
      label.style.border = `1px solid ${isSelected ? statusColor : "#3a3d41"}`
      label.style.boxShadow = "0 2px 8px rgba(0,0,0,0.3)"
      label.style.pointerEvents = "none"
      label.style.margin = "0"
      label.textContent = store.name
      el.appendChild(label)

      // Use 'center' anchor - transform translate(-50%, -50%) ensures perfect centering
      const marker = new maplibregl.Marker({
        element: el,
        anchor: "center"
      })
        .setLngLat([store.lng, store.lat])
        .addTo(map)

      el.addEventListener("click", (e) => {
        e.stopPropagation()
        setSelectedStore(store)
        if (mapRef.current) {
          mapRef.current.flyTo({
            center: [store.lng, store.lat],
            zoom: 14,
            duration: 1000
          })
        }
      })

      el.addEventListener("mouseenter", (e) => {
        e.stopPropagation()
        setHoveredStore(store.id)
        // Apply scale to marker circle - container is large enough to prevent position drift
        markerCircle.style.transform = "scale(1.15)"
        markerCircle.style.boxShadow = `0 0 16px ${statusColor}`
      })

      el.addEventListener("mouseleave", (e) => {
        e.stopPropagation()
        setHoveredStore(null)
        markerCircle.style.transform = "scale(1)"
        markerCircle.style.boxShadow = isSelected 
          ? `0 0 12px ${statusColor}` 
          : "0 2px 8px rgba(0,0,0,0.3)"
      })

      markersRef.current.push(marker)
    })

    return () => {
      markersRef.current.forEach(marker => marker.remove())
      markersRef.current = []
    }
  }, [layers.stores, stores, selectedStore, hoveredStore])

  // Update competitor markers
  useEffect(() => {
    if (!mapRef.current) return

    const map = mapRef.current

    competitorMarkersRef.current.forEach(marker => marker.remove())
    competitorMarkersRef.current = []

    if (!layers.competitor) return

    competitors.forEach(comp => {
      const el = document.createElement("div")
      el.className = "competitor-marker"
      el.style.width = "16px"
      el.style.height = "16px"
      el.style.cursor = "pointer"
      
      el.innerHTML = `
        <div style="
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #1a1d21;
          border: 2px solid #ef4444;
          position: relative;
        ">
          <div style="
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #ef4444;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
          "></div>
        </div>
      `

      if (comp.isNew) {
        el.style.animation = "pulse 2s infinite"
      }

      const marker = new maplibregl.Marker({
        element: el,
        anchor: "center"
      })
        .setLngLat([comp.lng, comp.lat])
        .addTo(map)

      competitorMarkersRef.current.push(marker)
    })

    return () => {
      competitorMarkersRef.current.forEach(marker => marker.remove())
      competitorMarkersRef.current = []
    }
  }, [layers.competitor, competitors])

  // Add CSS for pulse animation
  useEffect(() => {
    const style = document.createElement("style")
    style.textContent = `
      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
    `
    document.head.appendChild(style)
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style)
      }
    }
  }, [])

  const toggleAction = (id: number) => {
    setExpandedActions((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    )
  }

  const handleZoom = (delta: number) => {
    if (!mapRef.current) return
    const currentZoom = mapRef.current.getZoom()
    mapRef.current.zoomTo(currentZoom + delta, { duration: 200 })
  }

  const resetView = () => {
    if (!mapRef.current) return
    mapRef.current.flyTo({
      center: [127.0, 37.5], // Seoul center
      zoom: 11,
      duration: 1000
    })
  }

  const focusOnStore = (store: typeof stores[0]) => {
    setSelectedStore(store)
    if (!mapRef.current) return
    mapRef.current.flyTo({
      center: [store.lng, store.lat],
      zoom: 14,
      duration: 1000
    })
  }

  const filteredStores = stores.filter(store => 
    store.name.includes(searchQuery) || 
    store.region.includes(searchQuery) ||
    store.address.includes(searchQuery)
  )

  return (
    <div className="flex h-[calc(100vh-5px)] bg-background">
      {/* Left Sidebar - Tools */}
      <div className="w-14 bg-card border-r flex flex-col items-center py-4 gap-1">
        <Button 
          variant={viewMode === "map" ? "secondary" : "ghost"} 
          size="icon" 
          className="w-10 h-10"
          onClick={() => setViewMode("map")}
        >
          <MapIcon className="w-4 h-4" />
        </Button>
        <Button 
          variant={viewMode === "list" ? "secondary" : "ghost"} 
          size="icon" 
          className="w-10 h-10"
          onClick={() => setViewMode("list")}
        >
          <List className="w-4 h-4" />
        </Button>
        <div className="w-8 h-px bg-border my-2" />
        <Button 
          variant={showLayerPanel ? "secondary" : "ghost"} 
          size="icon" 
          className="w-10 h-10"
          onClick={() => setShowLayerPanel(!showLayerPanel)}
        >
          <Layers className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="w-10 h-10">
          <Filter className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="w-10 h-10">
          <BarChart3 className="w-4 h-4" />
        </Button>
        <div className="flex-1" />
        <Button variant="ghost" size="icon" className="w-10 h-10">
          <Target className="w-4 h-4" />
        </Button>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-[#1a1d21] overflow-hidden">
        {/* Search Bar */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 w-96">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="매장 검색 (이름, 지역, 주소)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-card/95 backdrop-blur border shadow-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          {searchQuery && filteredStores.length > 0 && (
            <Card className="mt-1 max-h-48 overflow-auto">
              <CardContent className="p-1">
                {filteredStores.map(store => (
                  <button
                    key={store.id}
                    onClick={() => {
                      focusOnStore(store)
                      setSearchQuery("")
                    }}
                    className="w-full flex items-center gap-2 p-2 rounded hover:bg-muted text-left text-sm"
                  >
                    <Store className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{store.name}</div>
                      <div className="text-xs text-muted-foreground">{store.region}</div>
                    </div>
                  </button>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Layer Panel */}
        {showLayerPanel && (
          <Card className="absolute left-4 top-16 w-52 z-20 shadow-xl">
            <CardHeader className="p-3 pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                Map Layers
                <Button variant="ghost" size="icon" className="w-6 h-6" onClick={() => setShowLayerPanel(false)}>
                  <X className="w-3 h-3" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 space-y-2.5">
              <label className="flex items-center gap-2.5 text-sm cursor-pointer hover:text-foreground text-muted-foreground transition-colors">
                <Checkbox
                  checked={layers.stores}
                  onCheckedChange={(c) => setLayers({ ...layers, stores: !!c })}
                />
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                크린토피아 매장
              </label>
              <label className="flex items-center gap-2.5 text-sm cursor-pointer hover:text-foreground text-muted-foreground transition-colors">
                <Checkbox
                  checked={layers.income}
                  onCheckedChange={(c) => setLayers({ ...layers, income: !!c })}
                />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                소득수준 히트맵
              </label>
              <label className="flex items-center gap-2.5 text-sm cursor-pointer hover:text-foreground text-muted-foreground transition-colors">
                <Checkbox
                  checked={layers.competitor}
                  onCheckedChange={(c) => setLayers({ ...layers, competitor: !!c })}
                />
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                경쟁 세탁소
              </label>
              <label className="flex items-center gap-2.5 text-sm cursor-pointer hover:text-foreground text-muted-foreground transition-colors">
                <Checkbox
                  checked={layers.customer}
                  onCheckedChange={(c) => setLayers({ ...layers, customer: !!c })}
                />
                <span className="w-2.5 h-2.5 rounded-full bg-violet-500" />
                고객 밀도
              </label>
              <label className="flex items-center gap-2.5 text-sm cursor-pointer hover:text-foreground text-muted-foreground transition-colors">
                <Checkbox
                  checked={layers.radius}
                  onCheckedChange={(c) => setLayers({ ...layers, radius: !!c })}
                />
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                상권 반경
              </label>
              <div className="pt-2 border-t border-border/50">
                <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-1">
                  <span>소득 수준</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] text-muted-foreground">낮음</span>
                  <div className="flex-1 h-2 rounded-full bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500" />
                  <span className="text-[9px] text-muted-foreground">높음</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Zoom Controls */}
        <div className="absolute right-4 top-4 z-20 flex flex-col gap-1">
          <Button variant="secondary" size="icon" className="w-9 h-9 shadow-lg" onClick={() => handleZoom(1)}>
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="icon" className="w-9 h-9 shadow-lg" onClick={() => handleZoom(-1)}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="icon" className="w-9 h-9 shadow-lg" onClick={resetView}>
            <Navigation className="w-4 h-4" />
          </Button>
        </div>

        {/* Interactive Map */}
        <div 
          ref={mapContainerRef}
          className="w-full h-full"
          style={{ position: "relative" }}
        />

        {/* Alert Overlay */}
        <div className="absolute left-4 bottom-4 space-y-1.5 max-w-xs z-20">
          {alerts.filter(a => !dismissedAlerts.includes(a.id)).slice(0, 2).map((alert) => (
            <Card
              key={alert.id}
              className={`cursor-pointer transition-all hover:shadow-lg border-l-2 bg-card/95 backdrop-blur ${
                alert.severity === "urgent" ? "border-l-red-500" : "border-l-orange-500"
              }`}
              onClick={() => {
                const store = stores.find((s) => s.id === alert.storeId)
                if (store) focusOnStore(store)
              }}
            >
              <CardContent className="p-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle
                    className={`w-3.5 h-3.5 shrink-0 ${
                      alert.severity === "urgent" ? "text-red-500" : "text-orange-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold">{alert.storeName}</span>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs font-medium truncate">{alert.title}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-5 h-5 shrink-0 hover:bg-muted"
                    onClick={(e) => {
                      e.stopPropagation()
                      setDismissedAlerts(prev => [...prev, alert.id])
                    }}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Store count indicator */}
        <div className="absolute top-4 left-4 z-20">
          <div className="bg-card/80 backdrop-blur rounded-lg px-3 py-2 flex items-center gap-3 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span className="text-xs font-medium">{stores.length} 매장</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="text-xs font-medium">{competitors.length} 경쟁점</span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />
              <span className="text-xs font-medium">{alerts.length} 알림</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Store Details */}
      {selectedStore && (
        <div className="w-96 bg-card border-l flex flex-col h-[calc(100vh-5px)] overflow-hidden relative">
          <ScrollArea className="flex-1 min-h-0">
            {/* Header */}
            <div className="p-4 border-b flex items-start gap-3 sticky top-0 left-0 right-0 z-10 bg-card">  
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-2xl">
                <Store className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h2 className="font-bold">크린토피아 {selectedStore.name}</h2>
                <p className="text-xs text-muted-foreground">
                  Store · {selectedStore.type} · {selectedStore.region}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="w-7 h-7"
                onClick={() => setSelectedStore(null)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Meta Info */}
            <div className="p-4 border-b grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
              <span className="text-muted-foreground">위치</span>
              <span>{selectedStore.address}</span>
              <span className="text-muted-foreground">유형</span>
              <span>{selectedStore.type}매장</span>
              <span className="text-muted-foreground">오픈일</span>
              <span>{selectedStore.openDate}</span>
              <span className="text-muted-foreground">영업면적</span>
              <span>{selectedStore.area}</span>
              <span className="text-muted-foreground">직원수</span>
              <span>{selectedStore.employees}명</span>
            </div>

            {/* KPIs */}
            <div className="p-4 border-b">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Details
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <Card className="bg-muted/50">
                  <CardContent className="p-3">
                    <div className="text-[10px] text-muted-foreground uppercase font-semibold">
                      월 매출
                    </div>
                    <div className="text-xl font-bold font-mono">
                      {selectedStore.revenue.toLocaleString()}
                      <span className="text-xs font-normal text-muted-foreground ml-1">
                        만원
                      </span>
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        selectedStore.revenueChange < 0 ? "text-red-500" : "text-green-500"
                      }`}
                    >
                      {selectedStore.revenueChange > 0 ? "▲" : "▼"}{" "}
                      {Math.abs(selectedStore.revenueChange)}% vs 예측
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-muted/50">
                  <CardContent className="p-3">
                    <div className="text-[10px] text-muted-foreground uppercase font-semibold">
                      월 주문건
                    </div>
                    <div className="text-xl font-bold font-mono">
                      {selectedStore.orders.toLocaleString()}
                      <span className="text-xs font-normal text-muted-foreground ml-1">
                        건
                      </span>
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        selectedStore.ordersChange < 0 ? "text-red-500" : "text-green-500"
                      }`}
                    >
                      {selectedStore.ordersChange > 0 ? "▲" : "▼"}{" "}
                      {Math.abs(selectedStore.ordersChange)}% vs 작년
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-muted/50">
                  <CardContent className="p-3">
                    <div className="text-[10px] text-muted-foreground uppercase font-semibold">
                      객단가
                    </div>
                    <div className="text-xl font-bold font-mono">
                      {selectedStore.aov.toLocaleString()}
                      <span className="text-xs font-normal text-muted-foreground ml-1">
                        원
                      </span>
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        selectedStore.aovChange < 0 ? "text-red-500" : "text-green-500"
                      }`}
                    >
                      {selectedStore.aovChange > 0 ? "▲" : "▼"}{" "}
                      {Math.abs(selectedStore.aovChange)}%
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-muted/50">
                  <CardContent className="p-3">
                    <div className="text-[10px] text-muted-foreground uppercase font-semibold">
                      재방문율
                    </div>
                    <div className="text-xl font-bold font-mono">
                      {selectedStore.returnRate}
                      <span className="text-xs font-normal text-muted-foreground ml-1">
                        %
                      </span>
                    </div>
                    <div
                      className={`text-xs font-semibold ${
                        selectedStore.returnChange < 0 ? "text-red-500" : "text-green-500"
                      }`}
                    >
                      {selectedStore.returnChange > 0 ? "▲" : "▼"}{" "}
                      {Math.abs(selectedStore.returnChange)}%p
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Observations */}
            {selectedStore.status !== "normal" && (
              <div className="p-4 border-b">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  Observations
                </h3>
                <Card
                  className={`${
                    selectedStore.status === "critical"
                      ? "bg-red-500/5 border-red-500/20"
                      : "bg-orange-500/5 border-orange-500/20"
                  }`}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle
                        className={`w-4 h-4 ${
                          selectedStore.status === "critical"
                            ? "text-red-500"
                            : "text-orange-500"
                        }`}
                      />
                      <span className="text-sm font-bold">
                        {selectedStore.status === "critical"
                          ? "매출 이상 감지"
                          : "B2B 고객 이탈 경고"}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {selectedStore.status === "critical"
                        ? "최근 4주 연속 예측 대비 실제 매출이 20% 이상 하회. 특히 1인 가구 세그먼트에서 −41% 급감. 경쟁점(세탁특공대 신촌점, 1/15 오픈) 영향이 주요 원인으로 추정됨."
                        : "주요 B2B 고객의 주문 주기가 증가하고 있습니다. 계약 갱신 리스크가 있으니 선제적 대응이 필요합니다."}
                    </p>
                    <p className="text-[10px] font-mono text-muted-foreground mt-2">
                      2025-02-04 09:15:22 KST · Confidence: 94%
                    </p>
                    <div className="flex gap-2 mt-3">
                      <Button size="sm" className="text-xs h-7">
                        Review
                      </Button>
                      <Button variant="outline" size="sm" className="text-xs h-7 bg-transparent">
                        Dismiss
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Peer Comparison */}
            <div className="p-4 border-b">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Peer Comparison — 유사 매장 대비
              </h3>
              <div className="space-y-3">
                {[
                  { label: "월매출", value: 56, color: "bg-red-500" },
                  { label: "주문건", value: 62, color: "bg-orange-500" },
                  { label: "객단가", value: 78, color: "bg-yellow-500" },
                  { label: "재방문율", value: 71, color: "bg-orange-500" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground w-14 text-right">
                      {item.label}
                    </span>
                    <div className="flex-1 h-2 bg-muted rounded-full relative">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${item.value}%` }}
                      />
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-foreground"
                        style={{ left: "83%" }}
                      />
                    </div>
                    <span
                      className={`text-xs font-mono w-10 ${
                        item.value < 70 ? "text-red-500" : "text-muted-foreground"
                      }`}
                    >
                      {item.value}%
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground text-right mt-2">
                흰 선 = 유사매장 평균 (83rd percentile target)
              </p>
            </div>

            {/* AI Recommended Actions */}
            <div className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  AI Recommended Actions
                </h3>
                <Badge variant="secondary" className="text-[10px] gap-1">
                  <Sparkles className="w-3 h-3" />
                  AI Generated · {aiActions.length} actions
                </Badge>
              </div>

              <div className="space-y-2">
                {aiActions.map((action) => {
                  const Icon = action.icon
                  const isExpanded = expandedActions.includes(action.id)

                  return (
                    <Card
                      key={action.id}
                      className={`transition-all ${isExpanded ? "border-accent/50 shadow-md" : ""}`}
                    >
                      <CardContent className="p-0">
                        <button
                          onClick={() => toggleAction(action.id)}
                          className="w-full p-3 flex items-start gap-3 text-left hover:bg-muted/50 transition-colors"
                        >
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center border ${typeColors[action.type]}`}
                          >
                            <Icon className={`w-4 h-4 ${typeIconColors[action.type]}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span
                                className={`text-[10px] font-bold uppercase ${
                                  action.priority === "high"
                                    ? "text-orange-500"
                                    : "text-blue-500"
                                }`}
                              >
                                {action.priority === "high" ? "높음" : "보통"} 우선순위
                              </span>
                            </div>
                            <div className="text-sm font-bold mb-1">{action.title}</div>
                            <p className="text-xs text-muted-foreground line-clamp-2">
                              {action.summary}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-2">
                              <Badge
                                variant="secondary"
                                className="text-[10px] bg-green-500/10 text-green-500"
                              >
                                {action.impact}
                              </Badge>
                              <Badge
                                variant="secondary"
                                className="text-[10px] bg-blue-500/10 text-blue-500"
                              >
                                {action.timeframe}
                              </Badge>
                              <Badge
                                variant="secondary"
                                className="text-[10px] bg-orange-500/10 text-orange-500"
                              >
                                {action.cost}
                              </Badge>
                            </div>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="px-3 pb-3 border-t">
                            <div className="pt-3 space-y-2">
                              {action.subActions.map((sub, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                                >
                                  <div className="w-5 h-5 rounded border-2 border-muted-foreground/30 flex items-center justify-center mt-0.5" />
                                  <div className="flex-1">
                                    <div className="text-sm font-semibold">{sub.name}</div>
                                    <div className="text-xs text-muted-foreground">
                                      {sub.desc}
                                    </div>
                                  </div>
                                  <Button size="sm" className="text-xs h-7">
                                    실행
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  )
}
