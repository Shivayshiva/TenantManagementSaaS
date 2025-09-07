"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Truck, PackageCheck, RefreshCcw, FileDown } from "lucide-react"

export default function CustomerOrdersPage() {
  const orders = [
    { id: "#1240", date: "2024-02-10", total: "$129.99", status: "out for delivery", items: 2 },
    { id: "#1239", date: "2024-02-02", total: "$49.99", status: "delivered", items: 1 },
    { id: "#1238", date: "2024-01-28", total: "$89.50", status: "processing", items: 3 },
  ]

  const statusToVariant: Record<string, any> = {
    delivered: "default",
    processing: "secondary",
    "out for delivery": "outline",
  }

  return (
    <div className="space-y-3 max-w-md mx-auto">
      {orders.map((o) => (
        <Card key={o.id}>
          <CardHeader className="py-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm">Order {o.id}</CardTitle>
              <Badge variant={statusToVariant[o.status] || "secondary"}>{o.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span>{o.date}</span>
              <span className="font-semibold">{o.total}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{o.items} items</span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="h-8 px-2 text-xs">
                  <Truck className="h-3 w-3 mr-1" /> Track
                </Button>
                <Button size="sm" variant="outline" className="h-8 px-2 text-xs">
                  <RefreshCcw className="h-3 w-3 mr-1" /> Reorder
                </Button>
                <Button size="sm" variant="ghost" className="h-8 px-2 text-xs">
                  <FileDown className="h-3 w-3 mr-1" /> Invoice
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}


