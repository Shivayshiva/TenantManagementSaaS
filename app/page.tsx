"use client"

import { useState } from "react"
import { TenantFilter } from "@/components/tenant-filter"
import { DashboardTabs } from "@/components/dashboard-tabs"
import { OverviewDashboard } from "@/components/overview-dashboard"
import { SalesDashboard } from "@/components/sales-dashboard"
import { OrdersDashboard } from "@/components/orders-dashboard"
import { PaymentsDashboard } from "@/components/payments-dashboard"
import { InventoryDashboard } from "@/components/inventory-dashboard"
import { AnalyticsDashboard } from "@/components/analytics-dashboard"

export default function SuperAdminDashboard() {
  const [selectedTenant, setSelectedTenant] = useState<string>("all")
  const [activeTab, setActiveTab] = useState<string>("overview")

  const renderDashboard = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewDashboard selectedTenant={selectedTenant} />
      case "sales":
        return <SalesDashboard selectedTenant={selectedTenant} />
      case "orders":
        return <OrdersDashboard selectedTenant={selectedTenant} />
      case "payments":
        return <PaymentsDashboard selectedTenant={selectedTenant} />
      case "inventory":
        return <InventoryDashboard selectedTenant={selectedTenant} />
      case "analytics":
        return <AnalyticsDashboard selectedTenant={selectedTenant} />
      default:
        return <OverviewDashboard selectedTenant={selectedTenant} />
    }
  }

  return (
    <div className="space-y-6">
      <TenantFilter selectedTenant={selectedTenant} onTenantChange={setSelectedTenant} />
      <DashboardTabs activeTab={activeTab} onTabChange={setActiveTab} />
      {renderDashboard()}
    </div>
  )
}
