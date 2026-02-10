"use client"

import React from "react"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Home,
  Store,
  Smartphone,
  Building2,
  FlaskConical,
  Network,
  AlertTriangle,
  Settings,
  ChevronRight,
  Search,
  MapPin,
  Lightbulb,
  PenTool,
} from "lucide-react"
import { Input } from "@/components/ui/input"

interface NavItem {
  label: string
  labelKo: string
  href: string
  icon: React.ElementType
  children?: { label: string; labelKo: string; href: string }[]
}

const navItems: NavItem[] = [
  {
    label: "Home",
    labelKo: "홈",
    href: "/",
    icon: Home,
  },
  {
    label: "Business Intelligence",
    labelKo: "비즈니스 인텔리전스",
    href: "/revenue",
    icon: Store,
    children: [
      { label: "F2F Franchise", labelKo: "대면 가맹", href: "/revenue/f2f" },
      { label: "O2O App-based", labelKo: "비대면 O2O", href: "/revenue/o2o" },
      { label: "B2B Corporate", labelKo: "B2B 기업", href: "/revenue/b2b" },
    ],
  },
  {
    label: "Store Digital Twin",
    labelKo: "매장 디지털 트윈",
    href: "/store-intelligence",
    icon: MapPin,
  },
  {
    label: "Strategic Insights",
    labelKo: "전략 인사이트",
    href: "/insights",
    icon: Lightbulb,
    children: [
      { label: "F2F Franchise", labelKo: "대면 가맹", href: "/insights/f2f" },
      { label: "O2O App-based", labelKo: "비대면 O2O", href: "/insights/o2o" },
      { label: "B2B Corporate", labelKo: "B2B 기업", href: "/insights/b2b" },
    ],
  },
  {
    label: "Simulation Lab",
    labelKo: "시뮬레이션",
    href: "/simulation",
    icon: FlaskConical,
    children: [
      { label: "Overview", labelKo: "전체 개요", href: "/simulation" },
      { label: "F2F Simulation", labelKo: "F2F 시뮬레이션", href: "/simulation/f2f" },
      { label: "O2O Simulation", labelKo: "O2O 시뮬레이션", href: "/simulation/o2o" },
      { label: "B2B Simulation", labelKo: "B2B 시뮬레이션", href: "/simulation/b2b" },
    ],
  },
  {
    label: "Ontology",
    labelKo: "온톨로지",
    href: "/ontology",
    icon: Network,
  },
  {
    label: "Alerts",
    labelKo: "알림",
    href: "/alerts",
    icon: AlertTriangle,
  },
  {
    label: "Insight Builder",
    labelKo: "인사이트 빌더",
    href: "/insight-builder",
    icon: PenTool,
    children: [
      { label: "F2F Franchise", labelKo: "대면 가맹", href: "/insight-builder/f2f" },
      { label: "O2O App-based", labelKo: "비대면 O2O", href: "/insight-builder/o2o" },
      { label: "B2B Corporate", labelKo: "B2B 기업", href: "/insight-builder/b2b" },
    ],
  },
]

export function PortalSidebar() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  const isChildActive = (children?: { href: string }[]) => {
    if (!children) return false
    return children.some((child) => pathname.startsWith(child.href))
  }

  return (
    <aside className="w-64 h-screen bg-sidebar border-r border-sidebar-border flex flex-col fixed left-0 top-0 z-50">
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/cleantopia-logo.png"
            alt="크린토피아 로고"
            width={32}
            height={32}
            className="rounded"
          />
          <div>
            <h1 className="text-sm font-semibold text-sidebar-foreground">Cleantopia</h1>
            <p className="text-xs text-muted-foreground">PwC Maester</p>
          </div>
        </Link>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-sidebar-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search..."
            className="pl-9 bg-sidebar-accent border-sidebar-border text-sm h-9"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href) || isChildActive(item.children)
          const hasChildren = item.children && item.children.length > 0

          return (
            <div key={item.href}>
              <Link
                href={hasChildren ? item.children![0].href : item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors group",
                  active
                    ? "bg-sidebar-accent text-sidebar-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="flex-1">{item.label}</span>
                {hasChildren && (
                  <ChevronRight
                    className={cn(
                      "w-4 h-4 transition-transform",
                      active && "rotate-90"
                    )}
                  />
                )}
              </Link>

              {/* Children */}
              {hasChildren && active && (
                <div className="ml-7 mt-1 space-y-1 border-l border-sidebar-border pl-3">
                  {item.children!.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={cn(
                        "block px-3 py-1.5 text-sm rounded transition-colors",
                        pathname === child.href || pathname.startsWith(child.href)
                          ? "text-accent"
                          : "text-muted-foreground hover:text-sidebar-foreground"
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      {/* Admin */}
      <div className="p-3 border-t border-sidebar-border">
        <Link
          href="/admin"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
        >
          <Settings className="w-4 h-4" />
          <span>Admin</span>
        </Link>
      </div>
    </aside>
  )
}
