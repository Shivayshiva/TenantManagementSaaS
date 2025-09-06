"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface RecentOrdersTableProps {
  selectedTenant: string
}

export function RecentOrdersTable({ selectedTenant }: RecentOrdersTableProps) {
  const orders = [
    { id: "#12345", customer: "John Doe", amount: "$299.99", status: "completed", time: "2 min ago" },
    { id: "#12346", customer: "Jane Smith", amount: "$149.50", status: "pending", time: "5 min ago" },
    { id: "#12347", customer: "Bob Johnson", amount: "$89.99", status: "processing", time: "8 min ago" },
    { id: "#12348", customer: "Alice Brown", amount: "$199.99", status: "completed", time: "12 min ago" },
    { id: "#12349", customer: "Charlie Wilson", amount: "$349.99", status: "cancelled", time: "15 min ago" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-emerald-100 text-emerald-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "processing":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">{order.id}</p>
                <p className="text-sm text-muted-foreground">{order.customer}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">{order.amount}</p>
                <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
