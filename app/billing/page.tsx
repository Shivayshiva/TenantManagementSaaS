import { BillingDashboard } from "@/components/billing-dashboard"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"

export default function BillingPage() {
  return (
    <div className="flex h-screen bg-background">
      <div className="flex-1 flex flex-col overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <BillingDashboard />
          </div>
      </div>
    </div>
  )
}
