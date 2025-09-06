"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Plus, ShoppingCart, Users } from "lucide-react"

export function SidebarWidgets() {
  return (
    <div className="w-80 bg-muted/30 p-4 space-y-4 overflow-y-auto">
      {/* Subscription & Plan Info */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Subscription & Plan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Current Plan</span>
            <Badge variant="secondary">Enterprise</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Active Tenants</span>
            <span className="text-sm font-medium">1,247 / 2,000</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: "62%" }}></div>
          </div>
          <p className="text-xs text-muted-foreground">Renews on Dec 15, 2024</p>
        </CardContent>
      </Card>

      {/* Notifications & Tasks */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications & Tasks
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <div className="flex items-start gap-2 p-2 bg-yellow-50 rounded-lg">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              <div>
                <p className="text-xs font-medium">System Maintenance</p>
                <p className="text-xs text-muted-foreground">Scheduled for tonight</p>
              </div>
            </div>
            <div className="flex items-start gap-2 p-2 bg-red-50 rounded-lg">
              <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
              <div>
                <p className="text-xs font-medium">Failed Payments</p>
                <p className="text-xs text-muted-foreground">5 payments need attention</p>
              </div>
            </div>
            <div className="flex items-start gap-2 p-2 bg-blue-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-xs font-medium">New Feature Request</p>
                <p className="text-xs text-muted-foreground">3 requests pending review</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Create Order
          </Button>
          <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
            <Users className="h-4 w-4 mr-2" />
            Add Staff
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
