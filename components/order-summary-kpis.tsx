"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, CheckCircle, XCircle, RotateCcw } from "lucide-react"

interface OrderSummaryKPIsProps {
  selectedTenant: string
}

export function OrderSummaryKPIs({ selectedTenant }: OrderSummaryKPIsProps) {
  const orderStats = [
    {
      status: "Pending",
      count: 45,
      percentage: 28.5,
      icon: Clock,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      status: "Completed",
      count: 89,
      percentage: 56.3,
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      status: "Cancelled",
      count: 12,
      percentage: 7.6,
      icon: XCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      status: "Returned",
      count: 12,
      percentage: 7.6,
      icon: RotateCcw,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {orderStats.map((stat, index) => (
            <div key={index} className={`p-4 rounded-lg ${stat.bgColor}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.status}</p>
                  <p className="text-2xl font-bold">{stat.count}</p>
                  <p className="text-xs text-muted-foreground">{stat.percentage}%</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
