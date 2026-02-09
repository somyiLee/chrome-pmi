"use client"

import { useState } from "react"
import { PortalHeader } from "@/components/portal/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  History,
  DollarSign,
  Store,
  Activity,
  Percent,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Zap,
  Lightbulb,
  Plus,
  Trash2,
  Save,
  X,
} from "lucide-react"

// Types
interface InsightItem {
  id: string
  type: "success" | "warning" | "danger"
  title: string
  description: string
}

interface ActionItem {
  id: string
  text: string
  progress?: number
}

interface WeeklyData {
  weekId: string
  weekLabel: string
  dateRange: string
  lastUpdated: string
  scoreCards: {
    revenue: { value: string; change: string; trend: "up" | "down" }
    stores: { value: string; change: string; trend: "up" | "down" }
    utilization: { value: string; change: string; trend: "up" | "down" | "warning" }
    sssg: { value: string; change: string; trend: "up" | "down" | "warning" }
  }
  insights: InsightItem[]
  completedActions: ActionItem[]
  inProgressActions: ActionItem[]
  newActions: ActionItem[]
}

// Mock data for weeks
const weeklyDataList: WeeklyData[] = [
  {
    weekId: "w06-2025",
    weekLabel: "W06 2025",
    dateRange: "2025년 2월 2주차 (2/10 - 2/16)",
    lastUpdated: "오늘 09:32",
    scoreCards: {
      revenue: { value: "₩2.1B", change: "전주 대비 +4.2%", trend: "up" },
      stores: { value: "1,218개", change: "신규 3개 오픈", trend: "up" },
      utilization: { value: "87.3%", change: "강남권 94% 초과", trend: "warning" },
      sssg: { value: "+2.8%", change: "부산 -1.2% 주의", trend: "warning" },
    },
    insights: [
      { id: "i1", type: "success", title: "수원 영통점 오픈 성공", description: "오픈 3일차 일매출 ₩4.2M 달성, 목표 대비 112%" },
      { id: "i2", type: "success", title: "프리미엄 서비스 확대 순조", description: "서울 12개 매장 추가 도입, 객단가 +32% 효과" },
      { id: "i3", type: "warning", title: "강남점 설비 과부하 지속", description: "피크 시간대 대기 30분 초과, 설비 추가 발주 필요" },
      { id: "i4", type: "danger", title: "부산 해운대점 매출 하락", description: "경쟁사 프로모션 영향, 긴급 대응 캠페인 검토 중" },
    ],
    completedActions: [
      { id: "c1", text: "수원 영통점 오픈" },
      { id: "c2", text: "에너지 효율 설비 3대 교체" },
    ],
    inProgressActions: [
      { id: "p1", text: "강남점 설비 발주", progress: 70 },
      { id: "p2", text: "부산 캠페인 기획", progress: 45 },
    ],
    newActions: [
      { id: "n1", text: "해운대점 긴급 프로모션" },
    ],
  },
  {
    weekId: "w05-2025",
    weekLabel: "W05 2025",
    dateRange: "2025년 2월 1주차 (2/3 - 2/9)",
    lastUpdated: "2/9 18:00",
    scoreCards: {
      revenue: { value: "₩2.0B", change: "전주 대비 +2.1%", trend: "up" },
      stores: { value: "1,215개", change: "신규 2개 오픈", trend: "up" },
      utilization: { value: "85.6%", change: "목표 달성", trend: "up" },
      sssg: { value: "+2.4%", change: "양호", trend: "up" },
    },
    insights: [
      { id: "i1", type: "success", title: "설 연휴 매출 호조", description: "전년 대비 +8.5% 성장" },
      { id: "i2", type: "warning", title: "배송 지연 이슈", description: "일부 지역 물류 지연 발생" },
    ],
    completedActions: [
      { id: "c1", text: "설 연휴 프로모션 종료" },
    ],
    inProgressActions: [
      { id: "p1", text: "수원 영통점 오픈 준비", progress: 90 },
    ],
    newActions: [],
  },
]

export default function F2FInsightBuilderPage() {
  const [selectedWeekId, setSelectedWeekId] = useState("w06-2025")
  const [editMode, setEditMode] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  // Get current week data
  const currentWeekData = weeklyDataList.find(w => w.weekId === selectedWeekId) || weeklyDataList[0]

  // Editable state
  const [insights, setInsights] = useState<InsightItem[]>(currentWeekData.insights)
  const [completedActions, setCompletedActions] = useState<ActionItem[]>(currentWeekData.completedActions)
  const [inProgressActions, setInProgressActions] = useState<ActionItem[]>(currentWeekData.inProgressActions)
  const [newActions, setNewActions] = useState<ActionItem[]>(currentWeekData.newActions)

  // Handle week change
  const handleWeekChange = (weekId: string) => {
    if (hasChanges) {
      if (!confirm("저장하지 않은 변경사항이 있습니다. 계속하시겠습니까?")) {
        return
      }
    }
    setSelectedWeekId(weekId)
    const weekData = weeklyDataList.find(w => w.weekId === weekId) || weeklyDataList[0]
    setInsights(weekData.insights)
    setCompletedActions(weekData.completedActions)
    setInProgressActions(weekData.inProgressActions)
    setNewActions(weekData.newActions)
    setHasChanges(false)
  }

  // Insight handlers
  const addInsight = () => {
    const newInsight: InsightItem = {
      id: `i-${Date.now()}`,
      type: "success",
      title: "",
      description: "",
    }
    setInsights([...insights, newInsight])
    setHasChanges(true)
  }

  const updateInsight = (id: string, field: keyof InsightItem, value: string) => {
    setInsights(insights.map(i => i.id === id ? { ...i, [field]: value } : i))
    setHasChanges(true)
  }

  const removeInsight = (id: string) => {
    setInsights(insights.filter(i => i.id !== id))
    setHasChanges(true)
  }

  // Action handlers
  const addAction = (type: "completed" | "inProgress" | "new") => {
    const newAction: ActionItem = {
      id: `a-${Date.now()}`,
      text: "",
      progress: type === "inProgress" ? 50 : undefined,
    }
    if (type === "completed") {
      setCompletedActions([...completedActions, newAction])
    } else if (type === "inProgress") {
      setInProgressActions([...inProgressActions, newAction])
    } else {
      setNewActions([...newActions, newAction])
    }
    setHasChanges(true)
  }

  const updateAction = (type: "completed" | "inProgress" | "new", id: string, field: "text" | "progress", value: string | number) => {
    const update = (actions: ActionItem[]) => actions.map(a => a.id === id ? { ...a, [field]: value } : a)
    if (type === "completed") {
      setCompletedActions(update(completedActions))
    } else if (type === "inProgress") {
      setInProgressActions(update(inProgressActions))
    } else {
      setNewActions(update(newActions))
    }
    setHasChanges(true)
  }

  const removeAction = (type: "completed" | "inProgress" | "new", id: string) => {
    if (type === "completed") {
      setCompletedActions(completedActions.filter(a => a.id !== id))
    } else if (type === "inProgress") {
      setInProgressActions(inProgressActions.filter(a => a.id !== id))
    } else {
      setNewActions(newActions.filter(a => a.id !== id))
    }
    setHasChanges(true)
  }

  // Save handler
  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
    setHasChanges(false)
    alert("저장되었습니다.")
  }

  const getInsightIcon = (type: InsightItem["type"]) => {
    switch (type) {
      case "success": return <CheckCircle2 className="w-4 h-4 text-green-400" />
      case "warning": return <AlertTriangle className="w-4 h-4 text-amber-400" />
      case "danger": return <AlertTriangle className="w-4 h-4 text-red-400" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <PortalHeader
        title="F2F Insight Builder"
        description="대면 가맹 비즈니스 주간 인사이트 보고서를 편집합니다"
      />

      <div className="p-6 space-y-6">
        {/* Header with Week Selector and Actions */}
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5 text-cyan-400" />
                <h2 className="text-sm font-medium">주간 인사이트 기록</h2>
                <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/30 text-xs">
                  {currentWeekData.weekLabel} 진행 중
                </Badge>
                {hasChanges && (
                  <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/30 text-xs">
                    수정됨
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-3">
                <Select value={selectedWeekId} onValueChange={handleWeekChange}>
                  <SelectTrigger className="w-[220px] bg-secondary/50">
                    <SelectValue placeholder="주차 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    {weeklyDataList.map(week => (
                      <SelectItem key={week.weekId} value={week.weekId}>
                        {week.weekLabel} - {week.dateRange.split("(")[0]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  onClick={handleSave}
                  disabled={!hasChanges || isSaving}
                  className="bg-cyan-600 hover:bg-cyan-700"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {isSaving ? "저장 중..." : "저장"}
                </Button>
              </div>
            </div>

            {/* Date Range and Last Updated */}
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30">
                  {currentWeekData.dateRange} - 현재
                </Badge>
                <span className="text-xs text-muted-foreground">마지막 업데이트: {currentWeekData.lastUpdated}</span>
              </div>

              {/* Score Cards - Read Only */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-gradient-to-br from-cyan-500/10 to-transparent rounded-lg p-3 border border-cyan-500/20">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs text-muted-foreground">주간 매출</span>
                  </div>
                  <div className="text-lg font-bold">{currentWeekData.scoreCards.revenue.value}</div>
                  <div className={`flex items-center gap-1 text-xs ${currentWeekData.scoreCards.revenue.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                    {currentWeekData.scoreCards.revenue.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {currentWeekData.scoreCards.revenue.change}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-500/10 to-transparent rounded-lg p-3 border border-green-500/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Store className="w-4 h-4 text-green-400" />
                    <span className="text-xs text-muted-foreground">가맹점 현황</span>
                  </div>
                  <div className="text-lg font-bold">{currentWeekData.scoreCards.stores.value}</div>
                  <div className={`flex items-center gap-1 text-xs ${currentWeekData.scoreCards.stores.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                    {currentWeekData.scoreCards.stores.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {currentWeekData.scoreCards.stores.change}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-amber-500/10 to-transparent rounded-lg p-3 border border-amber-500/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Activity className="w-4 h-4 text-amber-400" />
                    <span className="text-xs text-muted-foreground">평균 가동률</span>
                  </div>
                  <div className="text-lg font-bold">{currentWeekData.scoreCards.utilization.value}</div>
                  <div className={`flex items-center gap-1 text-xs ${currentWeekData.scoreCards.utilization.trend === "warning" ? "text-amber-400" : currentWeekData.scoreCards.utilization.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                    {currentWeekData.scoreCards.utilization.trend === "warning" ? <AlertTriangle className="w-3 h-3" /> : currentWeekData.scoreCards.utilization.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {currentWeekData.scoreCards.utilization.change}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-500/10 to-transparent rounded-lg p-3 border border-purple-500/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Percent className="w-4 h-4 text-purple-400" />
                    <span className="text-xs text-muted-foreground">SSSG</span>
                  </div>
                  <div className="text-lg font-bold">{currentWeekData.scoreCards.sssg.value}</div>
                  <div className={`flex items-center gap-1 text-xs ${currentWeekData.scoreCards.sssg.trend === "warning" ? "text-amber-400" : currentWeekData.scoreCards.sssg.trend === "up" ? "text-green-400" : "text-red-400"}`}>
                    {currentWeekData.scoreCards.sssg.trend === "warning" ? <AlertTriangle className="w-3 h-3" /> : currentWeekData.scoreCards.sssg.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {currentWeekData.scoreCards.sssg.change}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Key Insights - Editable */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                금주 핵심 인사이트
              </CardTitle>
              <Button variant="outline" size="sm" onClick={addInsight} className="h-8 bg-transparent">
                <Plus className="w-4 h-4 mr-1" />
                인사이트 추가
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Lightbulb className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">인사이트를 추가해주세요</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {insights.map((insight) => (
                    <div key={insight.id} className="bg-secondary/30 rounded-lg p-4 border border-border">
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          {getInsightIcon(insight.type)}
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <Select
                              value={insight.type}
                              onValueChange={(value) => updateInsight(insight.id, "type", value)}
                            >
                              <SelectTrigger className="w-[100px] h-7 text-xs bg-secondary/50">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="success">성공</SelectItem>
                                <SelectItem value="warning">주의</SelectItem>
                                <SelectItem value="danger">위험</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeInsight(insight.id)}
                              className="h-7 w-7 p-0 ml-auto text-muted-foreground hover:text-red-400"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                          <Input
                            placeholder="인사이트 제목"
                            value={insight.title}
                            onChange={(e) => updateInsight(insight.id, "title", e.target.value)}
                            className="h-8 text-sm font-medium bg-secondary/50"
                          />
                          <Textarea
                            placeholder="상세 설명을 입력하세요"
                            value={insight.description}
                            onChange={(e) => updateInsight(insight.id, "description", e.target.value)}
                            className="text-xs min-h-[60px] bg-secondary/50 resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Actions - Editable */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Completed Actions */}
          <Card className="bg-green-500/10 border-green-500/20">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-medium text-green-400 flex items-center gap-2">
                  완료된 액션
                  <Badge className="bg-green-500/20 text-green-400 text-xs">{completedActions.length}건</Badge>
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => addAction("completed")} className="h-7 w-7 p-0 text-green-400 hover:text-green-300">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {completedActions.map((action) => (
                <div key={action.id} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                  <Input
                    placeholder="액션 입력"
                    value={action.text}
                    onChange={(e) => updateAction("completed", action.id, "text", e.target.value)}
                    className="h-7 text-xs bg-transparent border-green-500/30 focus:border-green-500"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeAction("completed", action.id)}
                    className="h-7 w-7 p-0 text-muted-foreground hover:text-red-400 shrink-0"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
              {completedActions.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-2">완료된 액션이 없습니다</p>
              )}
            </CardContent>
          </Card>

          {/* In Progress Actions */}
          <Card className="bg-cyan-500/10 border-cyan-500/20">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-medium text-cyan-400 flex items-center gap-2">
                  진행 중 액션
                  <Badge className="bg-cyan-500/20 text-cyan-400 text-xs">{inProgressActions.length}건</Badge>
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => addAction("inProgress")} className="h-7 w-7 p-0 text-cyan-400 hover:text-cyan-300">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {inProgressActions.map((action) => (
                <div key={action.id} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                    <Input
                      placeholder="액션 입력"
                      value={action.text}
                      onChange={(e) => updateAction("inProgress", action.id, "text", e.target.value)}
                      className="h-7 text-xs bg-transparent border-cyan-500/30 focus:border-cyan-500"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAction("inProgress", action.id)}
                      className="h-7 w-7 p-0 text-muted-foreground hover:text-red-400 shrink-0"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2 pl-6">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      value={action.progress || 0}
                      onChange={(e) => updateAction("inProgress", action.id, "progress", parseInt(e.target.value) || 0)}
                      className="h-6 w-16 text-xs bg-transparent border-cyan-500/30"
                    />
                    <span className="text-xs text-muted-foreground">%</span>
                    <div className="flex-1 h-1.5 bg-cyan-500/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cyan-400 rounded-full transition-all"
                        style={{ width: `${action.progress || 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
              {inProgressActions.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-2">진행 중인 액션이 없습니다</p>
              )}
            </CardContent>
          </Card>

          {/* New Actions */}
          <Card className="bg-amber-500/10 border-amber-500/20">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xs font-medium text-amber-400 flex items-center gap-2">
                  신규 액션
                  <Badge className="bg-amber-500/20 text-amber-400 text-xs">{newActions.length}건</Badge>
                </CardTitle>
                <Button variant="ghost" size="sm" onClick={() => addAction("new")} className="h-7 w-7 p-0 text-amber-400 hover:text-amber-300">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {newActions.map((action) => (
                <div key={action.id} className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                  <Input
                    placeholder="액션 입력"
                    value={action.text}
                    onChange={(e) => updateAction("new", action.id, "text", e.target.value)}
                    className="h-7 text-xs bg-transparent border-amber-500/30 focus:border-amber-500"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeAction("new", action.id)}
                    className="h-7 w-7 p-0 text-muted-foreground hover:text-red-400 shrink-0"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
              {newActions.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-2">신규 액션이 없습니다</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
