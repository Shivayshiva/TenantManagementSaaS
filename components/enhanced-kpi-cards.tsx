"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Users, AlertTriangle } from "lucide-react"

interface EnhancedKPICardsProps {
  selectedTenant: string
}

export function EnhancedKPICards({ selectedTenant }: EnhancedKPICardsProps) {
  // Mock data that would be filtered by tenant
  const kpis = [
    {
      title: "Today's Sales",
      value: "$12,450",
      change: "+12.5%",
      trend: "up" as const,
      icon: DollarSign,
      color: "text-emerald-600",
    },
    {
      title: "Orders",
      value: "156",
      change: "+8.2%",
      trend: "up" as const,
      icon: ShoppingCart,
      color: "text-blue-600",
    },
    {
      title: "Customers",
      value: "2,847",
      change: "+15.3%",
      trend: "up" as const,
      icon: Users,
      color: "text-purple-600",
    },
    {
      title: "Inventory Alerts",
      value: "23",
      change: "-5.1%",
      trend: "down" as const,
      icon: AlertTriangle,
      color: "text-orange-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((kpi, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
            <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpi.value}</div>
            <div className="flex items-center text-xs text-muted-foreground">
              {kpi.trend === "up" ? (
                <TrendingUp className="mr-1 h-3 w-3 text-emerald-500" />
              ) : (
                <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
              )}
              <span className={kpi.trend === "up" ? "text-emerald-500" : "text-red-500"}>{kpi.change}</span>
              <span className="ml-1">from yesterday</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
