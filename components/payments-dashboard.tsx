"use client"

import { PaymentStatusKPIs } from "@/components/payment-status-kpis"
import { InvoiceChart } from "@/components/invoice-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

interface PaymentsDashboardProps {
  selectedTenant: string
}

export function PaymentsDashboard({ selectedTenant }: PaymentsDashboardProps) {
  const [timeFilter, setTimeFilter] = useState<"today" | "weekly" | "monthly">("today")

  const recentPayments = [
    { id: "PAY-001", amount: "$1,234.56", status: "completed", customer: "John Doe", date: "2024-01-15" },
    { id: "PAY-002", amount: "$567.89", status: "pending", customer: "Jane Smith", date: "2024-01-15" },
    { id: "PAY-003", amount: "$890.12", status: "failed", customer: "Bob Johnson", date: "2024-01-14" },
    { id: "PAY-004", amount: "$345.67", status: "completed", customer: "Alice Brown", date: "2024-01-14" },
  ]

  return (
    <div className="space-y-6">
      <PaymentStatusKPIs selectedTenant={selectedTenant} />

      <InvoiceChart selectedTenant={selectedTenant} timeFilter={timeFilter} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Payments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPayments.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{payment.id}</p>
                    <p className="text-sm text-muted-foreground">{payment.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{payment.amount}</p>
                    <Badge
                      variant={
                        payment.status === "completed"
                          ? "default"
                          : payment.status === "pending"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Credit Card</span>
                <span className="font-medium">65%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>PayPal</span>
                <span className="font-medium">20%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Bank Transfer</span>
                <span className="font-medium">10%</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Other</span>
                <span className="font-medium">5%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
