"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BarChart3, TrendingDown, TrendingUp, AlertTriangle, Plus, ShoppingCart, Users, Upload, Settings } from "lucide-react"

export default function ShopDashboardPage() {
  const quickStats = [
    { label: "Today's Sales", value: "₹12,450", change: "+12%", trend: "up" },
    { label: "Total Products", value: "1,247", change: "+3%", trend: "up" },
    { label: "Active Customers", value: "892", change: "-2%", trend: "down" },
    { label: "Low Stock Items", value: "23", change: "+5", trend: "warning" },
  ]

  const recentOrders = [
    { id: "#ORD-001", customer: "Rajesh Kumar", amount: "₹2,340", status: "completed", time: "2 mins ago" },
    { id: "#ORD-002", customer: "Priya Sharma", amount: "₹890", status: "pending", time: "5 mins ago" },
    { id: "#ORD-003", customer: "Amit Singh", amount: "₹1,560", status: "processing", time: "12 mins ago" },
    { id: "#ORD-004", customer: "Sneha Patel", amount: "₹3,200", status: "completed", time: "18 mins ago" },
  ]

  const topProducts = [
    { name: "Samsung Galaxy A54", sold: 45, revenue: "₹1,35,000", stock: 12 },
    { name: "iPhone 14 Case", sold: 89, revenue: "₹26,700", stock: 156 },
    { name: "Wireless Earbuds", sold: 67, revenue: "₹2,01,000", stock: 8 },
    { name: "Phone Charger", sold: 123, revenue: "₹36,900", stock: 45 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <main className="flex-1 p-6 md:ml-0">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickStats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <div
                      className={`flex items-center gap-1 text-sm ${
                        stat.trend === "up"
                          ? "text-green-600"
                          : stat.trend === "down"
                            ? "text-red-600"
                            : "text-orange-600"
                      }`}
                    >
                      {stat.trend === "up" ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : stat.trend === "down" ? (
                        <TrendingDown className="h-4 w-4" />
                      ) : (
                        <AlertTriangle className="h-4 w-4" />
                      )}
                      {stat.change}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>Latest transactions from your store</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.customer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{order.amount}</p>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              order.status === "completed"
                                ? "default"
                                : order.status === "pending"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {order.status}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{order.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Selling Products</CardTitle>
                <CardDescription>Best performers this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProducts.map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex-1">
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">Sold: {product.sold} units</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{product.revenue}</p>
                        <p className={`text-sm ${product.stock < 10 ? "text-red-600" : "text-muted-foreground"}`}>
                          Stock: {product.stock}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks to manage your store</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <Plus className="h-5 w-5" />
                  Add Product
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <ShoppingCart className="h-5 w-5" />
                  New Sale
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <Users className="h-5 w-5" />
                  Add Customer
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <Upload className="h-5 w-5" />
                  Import Data
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <BarChart3 className="h-5 w-5" />
                  View Reports
                </Button>
                <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                  <Settings className="h-5 w-5" />
                  Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}


