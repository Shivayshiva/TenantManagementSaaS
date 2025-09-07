"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  ShoppingCart, 
  Package, 
  Users, 
  Clock,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Bell
} from "lucide-react"

export default function StaffDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const stats = [
    { title: "Pending Orders", value: "23", change: "+3", icon: Clock, color: "text-orange-600" },
    { title: "Completed Today", value: "45", change: "+8", icon: CheckCircle, color: "text-green-600" },
    { title: "Customer Messages", value: "12", change: "+2", icon: MessageSquare, color: "text-blue-600" },
    { title: "Low Stock Items", value: "7", change: "-2", icon: AlertCircle, color: "text-red-600" }
  ]

  const pendingOrders = [
    { id: "#1234", customer: "John Doe", items: 3, amount: "$99.99", priority: "high", time: "2 min ago" },
    { id: "#1235", customer: "Jane Smith", items: 1, amount: "$49.99", priority: "medium", time: "5 min ago" },
    { id: "#1236", customer: "Bob Johnson", items: 5, amount: "$199.99", priority: "low", time: "10 min ago" }
  ]

  const customerMessages = [
    { id: 1, customer: "Alice Brown", message: "When will my order be shipped?", time: "5 min ago", status: "unread" },
    { id: 2, customer: "Charlie Wilson", message: "Can I change my delivery address?", time: "15 min ago", status: "read" },
    { id: 3, customer: "Diana Lee", message: "I received a damaged item", time: "1 hour ago", status: "unread" }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Staff Dashboard</h1>
        <p className="text-gray-600">Manage daily operations and customer service</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">{stat.change}</span> from yesterday
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="customers">Customer Service</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Pending Orders</CardTitle>
                <CardDescription>Orders waiting for processing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customer}</p>
                        <p className="text-xs text-gray-500">{order.time}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{order.amount}</p>
                        <Badge variant={order.priority === 'high' ? 'destructive' : order.priority === 'medium' ? 'default' : 'secondary'}>
                          {order.priority}
                        </Badge>
                        <p className="text-xs text-gray-500">{order.items} items</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Messages</CardTitle>
                <CardDescription>Recent customer inquiries</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {customerMessages.map((message) => (
                    <div key={message.id} className="flex items-start justify-between p-3 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{message.customer}</p>
                          {message.status === 'unread' && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{message.message}</p>
                        <p className="text-xs text-gray-500">{message.time}</p>
                      </div>
                      <Button size="sm" variant="outline">Reply</Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-20 flex flex-col">
                  <ShoppingCart className="h-6 w-6 mb-2" />
                  Process Order
                </Button>
                <Button variant="outline" className="h-20 flex flex-col">
                  <Package className="h-6 w-6 mb-2" />
                  Update Inventory
                </Button>
                <Button variant="outline" className="h-20 flex flex-col">
                  <MessageSquare className="h-6 w-6 mb-2" />
                  Reply to Customer
                </Button>
                <Button variant="outline" className="h-20 flex flex-col">
                  <Bell className="h-6 w-6 mb-2" />
                  View Notifications
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Order Management</CardTitle>
              <CardDescription>Process and manage customer orders</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Order processing interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory">
          <Card>
            <CardHeader>
              <CardTitle>Inventory Management</CardTitle>
              <CardDescription>Update stock levels and manage products</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Inventory management interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers">
          <Card>
            <CardHeader>
              <CardTitle>Customer Service</CardTitle>
              <CardDescription>Handle customer inquiries and support requests</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Customer service interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tasks">
          <Card>
            <CardHeader>
              <CardTitle>Task Management</CardTitle>
              <CardDescription>View and manage assigned tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Task management interface will be implemented here.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
