"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, CheckCircle, XCircle, RotateCcw } from "lucide-react"

interface PaymentStatusKPIsProps {
  selectedTenant: string
}

export function PaymentStatusKPIs({ selectedTenant }: PaymentStatusKPIsProps) {
  const paymentStats = [
    {
      status: "Pending",
      count: 23,
      amount: "$12,450",
      icon: Clock,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      status: "Completed",
      count: 156,
      amount: "$89,230",
      icon: CheckCircle,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      status: "Failed",
      count: 8,
      amount: "$3,120",
      icon: XCircle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      status: "Refunded",
      count: 5,
      amount: "$2,890",
      icon: RotateCcw,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {paymentStats.map((stat, index) => (
            <div key={index} className={`p-4 rounded-lg ${stat.bgColor}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.status}</p>
                  <p className="text-xl font-bold">{stat.count}</p>
                  <p className="text-sm font-semibold">{stat.amount}</p>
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
