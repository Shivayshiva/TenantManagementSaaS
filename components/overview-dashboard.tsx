"use client"

import { EnhancedKPICards } from "@/components/enhanced-kpi-cards"
import { SalesRevenueChart } from "@/components/sales-revenue-chart"
import { SystemHealth } from "@/components/system-health"
import { RecentActivity } from "@/components/recent-activity"
import { AlertsPanel } from "@/components/alerts-panel"
import { useState } from "react"

interface OverviewDashboardProps {
  selectedTenant: string
}

export function OverviewDashboard({ selectedTenant }: OverviewDashboardProps) {
  const [timeFilter, setTimeFilter] = useState<"today" | "weekly" | "monthly">("today")

  return (
    <div className="space-y-6">
      <EnhancedKPICards selectedTenant={selectedTenant} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalesRevenueChart selectedTenant={selectedTenant} timeFilter={timeFilter} onTimeFilterChange={setTimeFilter} />
        <SystemHealth />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivity />
        <AlertsPanel />
      </div>
    </div>
  )
}
