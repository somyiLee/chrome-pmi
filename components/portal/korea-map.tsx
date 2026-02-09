"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import maplibregl from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"
import {
  ArrowLeft,
  MapPin,
  TrendingUp,
  TrendingDown,
  Store,
  Package,
  Percent,
} from "lucide-react"

// Palantir-style colors
const COLORS = {
  primary: "#22d3ee",
  positive: "#4ade80",
  warning: "#facc15",
  negative: "#f87171",
  muted: "#525252",
  background: "#1a1a1a",
}

// South Korea regions with SVG path data (simplified)
const REGIONS = {
  seoul: {
    name: "Seoul",
    nameKo: "서울",
    path: "M 180 95 L 195 90 L 205 95 L 210 105 L 205 115 L 190 118 L 178 110 Z",
    center: { x: 192, y: 104 },
  },
  gyeonggi: {
    name: "Gyeonggi",
    nameKo: "경기",
    path: "M 145 70 L 180 60 L 220 70 L 235 90 L 230 130 L 210 145 L 170 150 L 140 130 L 135 100 Z M 180 95 L 195 90 L 205 95 L 210 105 L 205 115 L 190 118 L 178 110 Z",
    center: { x: 175, y: 110 },
  },
  incheon: {
    name: "Incheon",
    nameKo: "인천",
    path: "M 120 90 L 145 85 L 150 105 L 140 120 L 115 115 L 110 100 Z",
    center: { x: 130, y: 102 },
  },
  gangwon: {
    name: "Gangwon",
    nameKo: "강원",
    path: "M 220 55 L 280 40 L 310 70 L 300 120 L 260 150 L 230 130 L 220 90 Z",
    center: { x: 260, y: 95 },
  },
  chungbuk: {
    name: "Chungbuk",
    nameKo: "충북",
    path: "M 190 145 L 230 135 L 260 155 L 255 190 L 215 200 L 185 185 L 180 160 Z",
    center: { x: 218, y: 168 },
  },
  chungnam: {
    name: "Chungnam",
    nameKo: "충남",
    path: "M 100 140 L 145 130 L 180 145 L 185 185 L 165 210 L 120 220 L 85 190 L 80 160 Z",
    center: { x: 132, y: 175 },
  },
  daejeon: {
    name: "Daejeon",
    nameKo: "대전",
    path: "M 165 195 L 185 188 L 195 200 L 188 215 L 170 218 L 160 208 Z",
    center: { x: 175, y: 205 },
  },
  sejong: {
    name: "Sejong",
    nameKo: "세종",
    path: "M 155 170 L 175 165 L 182 178 L 175 190 L 158 188 L 152 180 Z",
    center: { x: 165, y: 178 },
  },
  jeonbuk: {
    name: "Jeonbuk",
    nameKo: "전북",
    path: "M 85 210 L 130 200 L 170 220 L 185 255 L 155 280 L 100 275 L 70 245 Z",
    center: { x: 125, y: 245 },
  },
  jeonnam: {
    name: "Jeonnam",
    nameKo: "전남",
    path: "M 55 275 L 100 265 L 145 280 L 160 320 L 140 365 L 90 380 L 45 350 L 35 310 Z",
    center: { x: 95, y: 325 },
  },
  gwangju: {
    name: "Gwangju",
    nameKo: "광주",
    path: "M 95 295 L 115 290 L 125 300 L 120 315 L 105 320 L 92 310 Z",
    center: { x: 108, y: 305 },
  },
  gyeongbuk: {
    name: "Gyeongbuk",
    nameKo: "경북",
    path: "M 230 145 L 295 130 L 330 170 L 320 230 L 280 260 L 225 250 L 200 210 L 210 175 Z",
    center: { x: 265, y: 195 },
  },
  daegu: {
    name: "Daegu",
    nameKo: "대구",
    path: "M 250 235 L 275 230 L 285 245 L 278 262 L 258 268 L 245 255 Z",
    center: { x: 265, y: 250 },
  },
  gyeongnam: {
    name: "Gyeongnam",
    nameKo: "경남",
    path: "M 160 280 L 220 260 L 275 275 L 290 320 L 260 365 L 195 375 L 150 340 L 145 300 Z",
    center: { x: 215, y: 320 },
  },
  ulsan: {
    name: "Ulsan",
    nameKo: "울산",
    path: "M 300 260 L 330 250 L 345 275 L 335 300 L 305 305 L 290 285 Z",
    center: { x: 318, y: 278 },
  },
  busan: {
    name: "Busan",
    nameKo: "부산",
    path: "M 280 340 L 310 325 L 340 345 L 335 375 L 300 390 L 275 370 Z",
    center: { x: 305, y: 358 },
  },
  jeju: {
    name: "Jeju",
    nameKo: "제주",
    path: "M 80 430 L 140 420 L 165 445 L 155 475 L 100 485 L 65 465 L 60 440 Z",
    center: { x: 112, y: 452 },
  },
}

// Region center coordinates for map markers
const REGION_COORDINATES: Record<string, { lat: number; lng: number }> = {
  seoul: { lat: 37.5665, lng: 126.9780 },
  gyeonggi: { lat: 37.4138, lng: 127.5183 },
  incheon: { lat: 37.4563, lng: 126.7052 },
  gangwon: { lat: 37.8228, lng: 128.1555 },
  chungbuk: { lat: 36.8000, lng: 127.7000 },
  chungnam: { lat: 36.5184, lng: 126.8000 },
  daejeon: { lat: 36.3504, lng: 127.3845 },
  sejong: { lat: 36.4800, lng: 127.2890 },
  jeonbuk: { lat: 35.7175, lng: 127.1530 },
  jeonnam: { lat: 34.8679, lng: 126.9910 },
  gwangju: { lat: 35.1595, lng: 126.8526 },
  gyeongbuk: { lat: 36.4919, lng: 128.8889 },
  daegu: { lat: 35.8714, lng: 128.6014 },
  gyeongnam: { lat: 35.4606, lng: 128.2132 },
  ulsan: { lat: 35.5384, lng: 129.3114 },
  busan: { lat: 35.1796, lng: 129.0756 },
  jeju: { lat: 33.4996, lng: 126.5312 },
}

interface RegionData {
  id: string
  stores: number
  revenue: string
  revenueValue: number
  change: number
  orders: number
  capacity: number
  status: "healthy" | "warning" | "critical"
}

interface StoreData {
  id: string
  name: string
  address: string
  revenue: string
  revenueValue: number
  change: number
  orders: number
  capacity: number
  status: "active" | "warning" | "inactive"
  lat: number
  lng: number
}

const regionData: Record<string, RegionData> = {
  seoul: { id: "seoul", stores: 342, revenue: "₩2.8B", revenueValue: 2800, change: 5.2, orders: 12450, capacity: 88, status: "healthy" },
  gyeonggi: { id: "gyeonggi", stores: 287, revenue: "₩1.9B", revenueValue: 1900, change: 3.8, orders: 9820, capacity: 82, status: "healthy" },
  incheon: { id: "incheon", stores: 98, revenue: "₩680M", revenueValue: 680, change: 4.1, orders: 3420, capacity: 79, status: "healthy" },
  busan: { id: "busan", stores: 156, revenue: "₩1.1B", revenueValue: 1100, change: -1.2, orders: 5680, capacity: 72, status: "warning" },
  daegu: { id: "daegu", stores: 87, revenue: "₩520M", revenueValue: 520, change: 2.5, orders: 2890, capacity: 75, status: "healthy" },
  gwangju: { id: "gwangju", stores: 62, revenue: "₩380M", revenueValue: 380, change: 6.2, orders: 1980, capacity: 68, status: "healthy" },
  daejeon: { id: "daejeon", stores: 54, revenue: "₩320M", revenueValue: 320, change: -0.8, orders: 1720, capacity: 65, status: "warning" },
  ulsan: { id: "ulsan", stores: 38, revenue: "₩245M", revenueValue: 245, change: 2.4, orders: 1280, capacity: 74, status: "healthy" },
  gangwon: { id: "gangwon", stores: 45, revenue: "₩210M", revenueValue: 210, change: 1.8, orders: 1150, capacity: 62, status: "healthy" },
  chungbuk: { id: "chungbuk", stores: 32, revenue: "₩180M", revenueValue: 180, change: 3.2, orders: 920, capacity: 70, status: "healthy" },
  chungnam: { id: "chungnam", stores: 48, revenue: "₩260M", revenueValue: 260, change: 2.1, orders: 1380, capacity: 73, status: "healthy" },
  sejong: { id: "sejong", stores: 12, revenue: "₩85M", revenueValue: 85, change: 8.5, orders: 480, capacity: 58, status: "healthy" },
  jeonbuk: { id: "jeonbuk", stores: 36, revenue: "₩195M", revenueValue: 195, change: 1.5, orders: 1050, capacity: 66, status: "healthy" },
  jeonnam: { id: "jeonnam", stores: 42, revenue: "₩220M", revenueValue: 220, change: 0.8, orders: 1180, capacity: 64, status: "healthy" },
  gyeongbuk: { id: "gyeongbuk", stores: 58, revenue: "₩340M", revenueValue: 340, change: 2.8, orders: 1820, capacity: 71, status: "healthy" },
  gyeongnam: { id: "gyeongnam", stores: 72, revenue: "₩420M", revenueValue: 420, change: 3.5, orders: 2280, capacity: 76, status: "healthy" },
  jeju: { id: "jeju", stores: 28, revenue: "₩165M", revenueValue: 165, change: 4.8, orders: 890, capacity: 55, status: "healthy" },
}

// Sample store data for drill-down
const storesByRegion: Record<string, StoreData[]> = {
  seoul: [
    { id: "s1", name: "Gangnam Hub", address: "강남구 테헤란로 152", revenue: "₩285M", revenueValue: 285, change: 5.2, orders: 3420, capacity: 92, status: "active", lat: 37.5, lng: 127.0 },
    { id: "s2", name: "Mapo Center", address: "마포구 월드컵북로 396", revenue: "₩198M", revenueValue: 198, change: 2.8, orders: 2890, capacity: 78, status: "active", lat: 37.55, lng: 126.9 },
    { id: "s3", name: "Songpa Plaza", address: "송파구 올림픽로 300", revenue: "₩176M", revenueValue: 176, change: 4.1, orders: 2450, capacity: 85, status: "active", lat: 37.51, lng: 127.1 },
    { id: "s4", name: "Yeongdeungpo Station", address: "영등포구 경인로 846", revenue: "₩165M", revenueValue: 165, change: -0.5, orders: 2180, capacity: 94, status: "warning", lat: 37.52, lng: 126.9 },
    { id: "s5", name: "Jongno Main", address: "종로구 종로 104", revenue: "₩142M", revenueValue: 142, change: 3.2, orders: 1890, capacity: 72, status: "active", lat: 37.57, lng: 127.0 },
    { id: "s6", name: "Nowon Express", address: "노원구 동일로 1414", revenue: "₩128M", revenueValue: 128, change: 6.8, orders: 1720, capacity: 68, status: "active", lat: 37.65, lng: 127.06 },
  ],
  busan: [
    { id: "b1", name: "Haeundae Beach", address: "해운대구 해운대로 570", revenue: "₩156M", revenueValue: 156, change: -1.2, orders: 2150, capacity: 65, status: "warning", lat: 35.16, lng: 129.16 },
    { id: "b2", name: "Seomyeon Central", address: "부산진구 서면로 68", revenue: "₩142M", revenueValue: 142, change: 2.5, orders: 1980, capacity: 78, status: "active", lat: 35.16, lng: 129.06 },
    { id: "b3", name: "Nampo Station", address: "중구 광복로 62", revenue: "₩118M", revenueValue: 118, change: -2.1, orders: 1620, capacity: 58, status: "warning", lat: 35.1, lng: 129.03 },
  ],
  incheon: [
    { id: "i1", name: "Bupyeong Main", address: "부평구 부평대로 283", revenue: "₩142M", revenueValue: 142, change: 4.1, orders: 1980, capacity: 85, status: "active", lat: 37.49, lng: 126.72 },
    { id: "i2", name: "Songdo Central", address: "연수구 송도과학로 32", revenue: "₩125M", revenueValue: 125, change: 5.8, orders: 1680, capacity: 72, status: "active", lat: 37.38, lng: 126.66 },
  ],
}

// Generate stores for other regions
Object.keys(regionData).forEach((regionId) => {
  if (!storesByRegion[regionId]) {
    const region = regionData[regionId]
    const storeCount = Math.min(region.stores, 5)
    storesByRegion[regionId] = Array.from({ length: storeCount }, (_, i) => ({
      id: `${regionId}-${i}`,
      name: `${REGIONS[regionId as keyof typeof REGIONS]?.name || regionId} Store ${i + 1}`,
      address: `${REGIONS[regionId as keyof typeof REGIONS]?.nameKo || regionId} 지역 ${i + 1}번가`,
      revenue: `₩${Math.floor(50 + Math.random() * 150)}M`,
      revenueValue: Math.floor(50 + Math.random() * 150),
      change: Math.round((Math.random() * 10 - 2) * 10) / 10,
      orders: Math.floor(500 + Math.random() * 2000),
      capacity: Math.floor(55 + Math.random() * 40),
      status: Math.random() > 0.8 ? "warning" : "active" as "active" | "warning",
      lat: 35 + Math.random() * 3,
      lng: 126 + Math.random() * 3,
    }))
  }
})

interface KoreaMapProps {
  onRegionSelect?: (regionId: string) => void
  onStoreSelect?: (storeId: string, regionId: string) => void
}

// SVG viewBox bounds: 0,0 to 380,520
// South Korea map bounds: [124.5, 33.0] to [131.0, 38.6]
const SVG_VIEWBOX = { width: 380, height: 520 }
const KOREA_BOUNDS = {
  minLng: 124.5,
  minLat: 33.0,
  maxLng: 131.0,
  maxLat: 38.6,
  width: 131.0 - 124.5,
  height: 38.6 - 33.0
}

// Convert SVG coordinates to lat/lng
const svgToLatLng = (x: number, y: number): [number, number] => {
  const lng = KOREA_BOUNDS.minLng + (x / SVG_VIEWBOX.width) * KOREA_BOUNDS.width
  const lat = KOREA_BOUNDS.maxLat - (y / SVG_VIEWBOX.height) * KOREA_BOUNDS.height // SVG Y is top-down, lat is bottom-up
  return [lng, lat]
}

export function KoreaMap({ onRegionSelect, onStoreSelect }: KoreaMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null)
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedStore, setSelectedStore] = useState<StoreData | null>(null)
  const [mapBounds, setMapBounds] = useState<{ sw: [number, number], ne: [number, number] } | null>(null)
  const [regionPaths, setRegionPaths] = useState<Record<string, { path: string, center: { x: number, y: number } }>>({})

  const getRegionColor = (regionId: string) => {
    const data = regionData[regionId]
    if (!data) return COLORS.muted
    
    if (selectedRegion === regionId) return COLORS.primary
    if (hoveredRegion === regionId) {
      // Use status color with low opacity (0.1) when hovered
      if (data.status === "critical") return `rgba(248, 113, 113, 0.5)` // COLORS.negative with alpha
      if (data.status === "warning") return `rgba(250, 204, 21, 0.5)` // COLORS.warning with alpha
      return `rgba(59, 140, 158, 0.8)` // Default hover color with alpha
    }
    
    if (data.status === "critical") return COLORS.negative
    if (data.status === "warning") return COLORS.warning
    
    // Color by revenue intensity
    const maxRevenue = Math.max(...Object.values(regionData).map(r => r.revenueValue))
    const intensity = data.revenueValue / maxRevenue
    const baseColor = { r: 34, g: 211, b: 238 } // cyan
    const alpha = 0.3 + intensity * 0.5
    return `rgba(${baseColor.r}, ${baseColor.g}, ${baseColor.b}, ${alpha})`
  }

  const handleRegionClick = useCallback((regionId: string) => {
    setSelectedRegion(regionId)
    setSelectedStore(null)
    onRegionSelect?.(regionId)
  }, [onRegionSelect])

  const handleRegionDoubleClick = useCallback((regionId: string) => {
    setSelectedRegion(regionId)
    setSelectedStore(null)
  }, [])

  const handleStoreClick = useCallback((store: StoreData) => {
    setSelectedStore(store)
    onStoreSelect?.(store.id, selectedRegion || "")
  }, [selectedRegion, onStoreSelect])

  const handleBack = useCallback(() => {
    if (selectedStore) {
      setSelectedStore(null)
    } else if (selectedRegion) {
      setSelectedRegion(null)
    }
  }, [selectedStore, selectedRegion])

  const currentRegion = selectedRegion ? REGIONS[selectedRegion as keyof typeof REGIONS] : null
  const currentRegionData = selectedRegion ? regionData[selectedRegion] : null
  const currentStores: StoreData[] = selectedRegion ? (storesByRegion[selectedRegion] || []) : []

  // Initialize map as background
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
      center: [127.5, 36.5], // South Korea center
      zoom: 7,
      pitch: 0,
      bearing: 0,
      attributionControl: false // Disable default attribution
    })

    // Disable zoom and pan controls
    map.scrollZoom.disable()
    map.doubleClickZoom.disable()
    map.boxZoom.disable()
    map.dragPan.disable()
    map.dragRotate.disable()
    map.keyboard.disable()

    const updateBounds = () => {
      if (mapRef.current && mapContainerRef.current) {
        const bounds = mapRef.current.getBounds()
        const currentBounds = {
          sw: [bounds.getWest(), bounds.getSouth()] as [number, number],
          ne: [bounds.getEast(), bounds.getNorth()] as [number, number]
        }
        setMapBounds(currentBounds)
        
        // Generate SVG paths from actual map coordinates
        try {
          const newPaths: Record<string, { path: string, center: { x: number, y: number } }> = {}
          
          const map = mapRef.current
          if (!map) return
          
          Object.entries(REGION_COORDINATES).forEach(([regionId, coords]) => {
            const data = regionData[regionId]
            if (!data) return
            
            // Get pixel coordinates for region center
            const centerPixel = map.project([coords.lng, coords.lat])
            
            // Create a hexagon around the center point
            // Size based on store count (larger regions = more stores)
            const baseRadius = 30
            const radiusMultiplier = Math.max(0.6, Math.min(1.5, data.stores / 200))
            const radius = baseRadius * radiusMultiplier
            const sides = 6
            
            // Generate hexagon points
            const points: string[] = []
            for (let i = 0; i < sides; i++) {
              const angle = (i * 360) / sides - 90 // Start from top
              const rad = (angle * Math.PI) / 180
              const x = centerPixel.x + radius * Math.cos(rad)
              const y = centerPixel.y + radius * Math.sin(rad)
              points.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`)
            }
            points.push('Z')
            
            newPaths[regionId] = {
              path: points.join(' '),
              center: { x: centerPixel.x, y: centerPixel.y }
            }
          })
          
          setRegionPaths(newPaths)
        } catch (error) {
          console.error("Error generating region paths:", error)
        }
      }
    }

    map.on("load", () => {
      map.setPaintProperty("simple-tiles", "raster-opacity", 0.7)
      // Fit map to South Korea bounds
      const bounds: [[number, number], [number, number]] = [
        [KOREA_BOUNDS.minLng, KOREA_BOUNDS.minLat], // Southwest corner
        [KOREA_BOUNDS.maxLng, KOREA_BOUNDS.maxLat]  // Northeast corner
      ]
      map.fitBounds(bounds, {
        padding: { top: 20, bottom: 20, left: 20, right: 20 },
        duration: 0
      })
      
      // Update bounds immediately and after a short delay to ensure fitBounds completed
      updateBounds()
      setTimeout(() => {
        updateBounds()
      }, 50)
    })
    
    // Also update on idle to catch any delayed updates
    map.once("idle", () => {
      updateBounds()
    })

    // Update bounds on move/zoom
    map.on("moveend", updateBounds)
    map.on("zoomend", updateBounds)

    mapRef.current = map

    return () => {
      map.off("moveend", updateBounds)
      map.off("zoomend", updateBounds)
      map.remove()
      mapRef.current = null
    }
  }, [])

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {(selectedRegion || selectedStore) && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={handleBack}
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            )}
            <div>
              <CardTitle className="text-sm font-medium">
                {selectedStore
                  ? selectedStore.name
                  : selectedRegion
                    ? `${currentRegion?.name} (${currentRegion?.nameKo})`
                    : "Store Distribution Map"}
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">
                {selectedStore
                  ? selectedStore.address
                  : selectedRegion
                    ? `${currentRegionData?.stores} stores in region`
                    : "Click region to drill in, double-click for details"}
              </p>
            </div>
          </div>
          {selectedRegion && !selectedStore && (
            <Badge variant="outline" className={cn(
              "text-xs",
              currentRegionData?.status === "warning" 
                ? "border-[#facc15] text-[#facc15]" 
                : "border-[#22d3ee] text-[#22d3ee]"
            )}>
              {currentRegionData?.status === "warning" ? "Needs Attention" : "Healthy"}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {!selectedRegion ? (
          // National Map View
          <div className="flex gap-4">
            <div className="flex-1 relative">
              {/* Map background */}
              {!selectedStore && (
              <div 
                ref={mapContainerRef}
                className="w-full h-[520px] rounded-lg overflow-hidden cursor-default"
              />)}
              {/* SVG overlay on top of map */}
              {Object.keys(regionPaths).length > 0 && (
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  style={{ 
                    background: "transparent"
                  }}
                  preserveAspectRatio="none"
                >
                  {/* Render regions */}
                  {Object.entries(regionPaths).map(([id, pathData]) => {
                    const data = regionData[id]
                    if (!data) return null
                    
                    return (
                      <g key={id} className="pointer-events-auto">
                        <path
                          d={pathData.path}
                          fill={getRegionColor(id)}
                          stroke="#333"
                          strokeWidth={selectedRegion === id ? 2 : 1}
                          className="cursor-pointer transition-all duration-200"
                          onMouseEnter={() => setHoveredRegion(id)}
                          onMouseLeave={() => setHoveredRegion(null)}
                          onClick={() => handleRegionClick(id)}
                          onDoubleClick={() => handleRegionDoubleClick(id)}
                        />
                        {/* Store count indicator */}
                        <g
                          transform={`translate(${pathData.center.x}, ${pathData.center.y})`}
                          className="pointer-events-none"
                        >
                          <circle r="12" fill="#1a1a1a" opacity="0.8" />
                          <text
                            textAnchor="middle"
                            dy="4"
                            fill="#e5e5e5"
                            fontSize="10"
                            fontWeight="600"
                          >
                            {data.stores}
                          </text>
                        </g>
                      </g>
                    )
                  })}
                </svg>
              )}
            </div>
            
            {/* Region Info Panel */}
            <div className="w-48 space-y-2">
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                {hoveredRegion ? "Region Details" : "Top Regions"}
              </div>
              {hoveredRegion ? (
                <RegionInfoPanel regionId={hoveredRegion} />
              ) : (
                <div className="space-y-2">
                  {Object.entries(regionData)
                    .sort((a, b) => b[1].revenueValue - a[1].revenueValue)
                    .slice(0, 5)
                    .map(([id, data]) => (
                      <div
                        key={id}
                        className="flex items-center justify-between p-2 rounded bg-secondary/50 cursor-pointer hover:bg-secondary transition-colors"
                        onClick={() => handleRegionClick(id)}
                      >
                        <span className="text-xs font-medium">
                          {REGIONS[id as keyof typeof REGIONS]?.nameKo}
                        </span>
                        <div className="text-right">
                          <div className="text-xs font-medium">{data.revenue}</div>
                          <div className={cn(
                            "text-[10px]",
                            data.change >= 0 ? "text-[#4ade80]" : "text-[#f87171]"
                          )}>
                            {data.change >= 0 ? "+" : ""}{data.change}%
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        ) : selectedStore ? (
          // Store Detail View
          <StoreDetailPanel store={selectedStore} />
        ) : (
          // Region Drill-down View
          <div className="space-y-4 h-[520px]">
            {/* Region KPIs */}
            <div className="grid grid-cols-4 gap-3">
              <div className="bg-secondary/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Store className="h-3.5 w-3.5" />
                  <span className="text-xs">Stores</span>
                </div>
                <div className="text-lg font-semibold">{currentRegionData?.stores}</div>
              </div>
              <div className="bg-secondary/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span className="text-xs">Revenue</span>
                </div>
                <div className="text-lg font-semibold">{currentRegionData?.revenue}</div>
              </div>
              <div className="bg-secondary/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Package className="h-3.5 w-3.5" />
                  <span className="text-xs">Orders</span>
                </div>
                <div className="text-lg font-semibold">{currentRegionData?.orders.toLocaleString()}</div>
              </div>
              <div className="bg-secondary/50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Percent className="h-3.5 w-3.5" />
                  <span className="text-xs">Capacity</span>
                </div>
                <div className={cn(
                  "text-lg font-semibold",
                  (currentRegionData?.capacity || 0) > 85 ? "text-[#facc15]" : ""
                )}>
                  {currentRegionData?.capacity}%
                </div>
              </div>
            </div>

            {/* Store List */}
            <div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                Stores in {currentRegion?.name}
              </div>
              <div className="space-y-1 max-h-[410px] overflow-y-auto">
                {currentStores.map((store: StoreData) => {
                  const isSelected = selectedStore !== null && (selectedStore as StoreData).id === store.id
                  return (
                  <div
                    key={store.id}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors",
                      isSelected
                        ? "bg-[#22d3ee]/20 border border-[#22d3ee]/40"
                        : "bg-secondary/30 hover:bg-secondary/50"
                    )}
                    onClick={() => handleStoreClick(store)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        store.status === "active" ? "bg-[#4ade80]" : "bg-[#facc15]"
                      )} />
                      <div>
                        <div className="text-sm font-medium">{store.name}</div>
                        <div className="text-xs text-muted-foreground">{store.address}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{store.revenue}</div>
                      <div className={cn(
                        "text-xs flex items-center justify-end gap-1",
                        store.change >= 0 ? "text-[#4ade80]" : "text-[#f87171]"
                      )}>
                        {store.change >= 0 ? (
                          <TrendingUp className="h-3 w-3" />
                        ) : (
                          <TrendingDown className="h-3 w-3" />
                        )}
                        {store.change >= 0 ? "+" : ""}{store.change}%
                      </div>
                    </div>
                  </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function RegionInfoPanel({ regionId }: { regionId: string }) {
  const region = REGIONS[regionId as keyof typeof REGIONS]
  const data = regionData[regionId]
  
  if (!region || !data) return null
  
  return (
    <div className="space-y-3">
      <div>
        <div className="text-sm font-semibold">{region.name}</div>
        <div className="text-xs text-muted-foreground">{region.nameKo}</div>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-xs text-muted-foreground">Stores</span>
          <span className="text-xs font-medium">{data.stores}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-xs text-muted-foreground">Revenue</span>
          <span className="text-xs font-medium">{data.revenue}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-xs text-muted-foreground">MoM</span>
          <span className={cn(
            "text-xs font-medium",
            data.change >= 0 ? "text-[#4ade80]" : "text-[#f87171]"
          )}>
            {data.change >= 0 ? "+" : ""}{data.change}%
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-xs text-muted-foreground">Orders</span>
          <span className="text-xs font-medium">{data.orders.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-xs text-muted-foreground">Capacity</span>
          <span className={cn(
            "text-xs font-medium",
            data.capacity > 85 ? "text-[#facc15]" : ""
          )}>
            {data.capacity}%
          </span>
        </div>
      </div>
    </div>
  )
}

function StoreDetailPanel({ store }: { store: StoreData }) {
  return (
    <div className="space-y-4 h-[520px]">
      {/* Store Status Header */}
      <div className="flex items-center gap-3">
        <div className={cn(
          "w-3 h-3 rounded-full",
          store.status === "active" ? "bg-[#4ade80]" : "bg-[#facc15]"
        )} />
        <Badge variant="outline" className={cn(
          "text-xs",
          store.status === "active"
            ? "border-[#4ade80] text-[#4ade80]"
            : "border-[#facc15] text-[#facc15]"
        )}>
          {store.status === "active" ? "Operating Normally" : "Needs Attention"}
        </Badge>
      </div>

      {/* Store Metrics Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="text-xs text-muted-foreground mb-1">Monthly Revenue</div>
          <div className="text-2xl font-semibold">{store.revenue}</div>
          <div className={cn(
            "text-xs flex items-center gap-1 mt-1",
            store.change >= 0 ? "text-[#4ade80]" : "text-[#f87171]"
          )}>
            {store.change >= 0 ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {store.change >= 0 ? "+" : ""}{store.change}% vs last month
          </div>
        </div>
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="text-xs text-muted-foreground mb-1">Monthly Orders</div>
          <div className="text-2xl font-semibold">{store.orders.toLocaleString()}</div>
          <div className="text-xs text-muted-foreground mt-1">
            ~{Math.round(store.orders / 30)} orders/day
          </div>
        </div>
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="text-xs text-muted-foreground mb-1">Capacity Utilization</div>
          <div className={cn(
            "text-2xl font-semibold",
            store.capacity > 90 ? "text-[#f87171]" : store.capacity > 80 ? "text-[#facc15]" : ""
          )}>
            {store.capacity}%
          </div>
          <div className="w-full bg-secondary rounded-full h-1.5 mt-2">
            <div
              className={cn(
                "h-1.5 rounded-full transition-all",
                store.capacity > 90 ? "bg-[#f87171]" : store.capacity > 80 ? "bg-[#facc15]" : "bg-[#22d3ee]"
              )}
              style={{ width: `${store.capacity}%` }}
            />
          </div>
        </div>
        <div className="bg-secondary/50 rounded-lg p-4">
          <div className="text-xs text-muted-foreground mb-1">Avg Ticket Size</div>
          <div className="text-2xl font-semibold">
            ₩{Math.round(store.revenueValue * 1000000 / store.orders).toLocaleString()}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            per order
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="flex-1 bg-transparent text-xs">
          <MapPin className="h-3.5 w-3.5 mr-1.5" />
          View on Map
        </Button>
        <Button variant="outline" size="sm" className="flex-1 bg-transparent text-xs">
          View Full Report
        </Button>
      </div>
    </div>
  )
}
