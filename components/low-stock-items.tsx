"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle } from "lucide-react"

interface LowStockItemsProps {
  selectedTenant: string
}

export function LowStockItems({ selectedTenant }: LowStockItemsProps) {
  const lowStockItems = [
    { name: "iPhone 15 Pro", stock: 5, threshold: 20 },
    { name: "MacBook Air", stock: 3, threshold: 15 },
    { name: "AirPods Max", stock: 2, threshold: 10 },
    { name: "iPad Mini", stock: 8, threshold: 25 },
    { name: "Apple Watch Ultra", stock: 4, threshold: 12 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-orange-500" />
          Low Stock Items
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {lowStockItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 border rounded-lg bg-orange-50">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">Threshold: {item.threshold}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-orange-600">{item.stock}</p>
                <p className="text-xs text-muted-foreground">remaining</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
