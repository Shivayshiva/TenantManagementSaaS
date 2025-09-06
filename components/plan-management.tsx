"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Edit, Check, X, Users, Building2, ShoppingCart, Zap } from "lucide-react"

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 29,
    interval: "month",
    description: "Perfect for small businesses getting started",
    features: {
      shops: 1,
      staff: 5,
      customers: 100,
      orders: 500,
      storage: "1GB",
      support: "Email",
      analytics: false,
      api: false,
      customDomain: false,
    },
    subscribers: 234,
    revenue: 6786,
    active: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: 99,
    interval: "month",
    description: "For growing businesses with multiple locations",
    features: {
      shops: 5,
      staff: 25,
      customers: 1000,
      orders: 5000,
      storage: "10GB",
      support: "Priority Email",
      analytics: true,
      api: true,
      customDomain: true,
    },
    subscribers: 456,
    revenue: 45144,
    active: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 299,
    interval: "month",
    description: "For large enterprises with custom needs",
    features: {
      shops: "Unlimited",
      staff: "Unlimited",
      customers: "Unlimited",
      orders: "Unlimited",
      storage: "100GB",
      support: "24/7 Phone & Email",
      analytics: true,
      api: true,
      customDomain: true,
    },
    subscribers: 234,
    revenue: 69966,
    active: true,
  },
]

export function PlanManagement() {
  const [editingPlan, setEditingPlan] = useState<string | null>(null)
  const [planData, setPlanData] = useState(plans)

  const handleEdit = (planId: string) => {
    setEditingPlan(planId)
  }

  const handleSave = (planId: string) => {
    setEditingPlan(null)
    // Save logic here
  }

  const handleCancel = () => {
    setEditingPlan(null)
    // Reset changes
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {planData.map((plan) => (
          <Card key={plan.id} className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground">{plan.name}</CardTitle>
                <div className="flex items-center space-x-2">
                  <Switch checked={plan.active} />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(plan.id)}
                    disabled={editingPlan === plan.id}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                {editingPlan === plan.id ? (
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold">$</span>
                    <Input defaultValue={plan.price} className="w-20" />
                    <span className="text-muted-foreground">/{plan.interval}</span>
                  </div>
                ) : (
                  <div className="text-2xl font-bold text-foreground">
                    ${plan.price}
                    <span className="text-base font-normal text-muted-foreground">/{plan.interval}</span>
                  </div>
                )}
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Plan Stats */}
              <div className="grid grid-cols-2 gap-4 p-3 bg-muted rounded-lg">
                <div className="text-center">
                  <div className="text-lg font-semibold text-foreground">{plan.subscribers}</div>
                  <div className="text-xs text-muted-foreground">Subscribers</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-foreground">${plan.revenue.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">Monthly Revenue</div>
                </div>
              </div>

              <Separator />

              {/* Features */}
              <div className="space-y-3">
                <h4 className="font-medium text-foreground">Features & Limits</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Building2 className="w-4 h-4 text-muted-foreground" />
                      <span>Shops</span>
                    </div>
                    <Badge variant="outline">{plan.features.shops}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span>Staff</span>
                    </div>
                    <Badge variant="outline">{plan.features.staff}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <ShoppingCart className="w-4 h-4 text-muted-foreground" />
                      <span>Customers</span>
                    </div>
                    <Badge variant="outline">{plan.features.customers}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Storage</span>
                    <Badge variant="outline">{plan.features.storage}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Support</span>
                    <Badge variant="outline">{plan.features.support}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Zap className="w-4 h-4 text-muted-foreground" />
                      <span>Advanced Analytics</span>
                    </div>
                    {plan.features.analytics ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <X className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span>API Access</span>
                    {plan.features.api ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <X className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Custom Domain</span>
                    {plan.features.customDomain ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <X className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </div>

              {editingPlan === plan.id && (
                <div className="flex space-x-2 pt-4">
                  <Button size="sm" onClick={() => handleSave(plan.id)} className="flex-1">
                    Save Changes
                  </Button>
                  <Button size="sm" variant="outline" onClick={handleCancel} className="flex-1 bg-transparent">
                    Cancel
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
