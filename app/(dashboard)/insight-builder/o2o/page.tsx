"use client"

import { PortalHeader } from "@/components/portal/header"
import { Card, CardContent } from "@/components/ui/card"
import { PenTool } from "lucide-react"

export default function O2OInsightBuilderPage() {
  return (
    <div className="min-h-screen bg-background">
      <PortalHeader
        title="O2O Insight Builder"
        description="비대면 O2O 비즈니스 인사이트 보고서를 작성합니다"
      />

      <div className="p-6">
        <Card className="bg-card border-border">
          <CardContent className="flex flex-col items-center justify-center py-24">
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
              <PenTool className="w-8 h-8 text-green-400" />
            </div>
            <h2 className="text-lg font-semibold mb-2">O2O Insight Builder</h2>
            <p className="text-sm text-muted-foreground text-center max-w-md">
              비대면 O2O 비즈니스에 대한 주간 전략 인사이트 보고서를 작성할 수 있습니다.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
