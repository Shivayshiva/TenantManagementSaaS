"use client"

import { OrderSummaryKPIs } from "@/components/order-summary-kpis"
import { RecentOrdersTable } from "@/components/recent-orders-table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface OrdersDashboardProps {
  selectedTenant: string
}

export function OrdersDashboard({ selectedTenant }: OrdersDashboardProps) {
  return (
    <div className="space-y-6">
      <OrderSummaryKPIs selectedTenant={selectedTenant} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentOrdersTable selectedTenant={selectedTenant} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order Fulfillment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Processing</span>
                <span>45%</span>
              </div>
              <Progress value={45} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Shipped</span>
                <span>30%</span>
              </div>
              <Progress value={30} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Delivered</span>
                <span>20%</span>
              </div>
              <Progress value={20} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Returned</span>
                <span>5%</span>
              </div>
              <Progress value={5} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
