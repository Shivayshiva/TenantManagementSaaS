"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Plus, Edit, Copy, Trash2, Users, Building2 } from "lucide-react"

const onboardingTemplates = [
  {
    id: 1,
    name: "Retail Store Template",
    description: "Perfect for retail businesses with physical and online presence",
    industry: "Retail",
    features: ["Inventory Management", "POS Integration", "Customer Loyalty", "Multi-location"],
    tenants: 234,
    status: "active",
  },
  {
    id: 2,
    name: "Restaurant Template",
    description: "Designed for restaurants and food service businesses",
    industry: "Food & Beverage",
    features: ["Menu Management", "Order Tracking", "Table Reservations", "Delivery Integration"],
    tenants: 156,
    status: "active",
  },
  {
    id: 3,
    name: "Professional Services",
    description: "For consultants, agencies, and service-based businesses",
    industry: "Professional Services",
    features: ["Client Management", "Project Tracking", "Time Billing", "Document Sharing"],
    tenants: 89,
    status: "active",
  },
  {
    id: 4,
    name: "E-commerce Template",
    description: "Comprehensive online store setup with payment processing",
    industry: "E-commerce",
    features: ["Product Catalog", "Shopping Cart", "Payment Gateway", "Shipping Integration"],
    tenants: 67,
    status: "draft",
  },
]

export function OnboardingTemplates() {
  return (
    <div className="space-y-6">
      {/* Template Overview */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium text-foreground">Onboarding Templates</h3>
          <p className="text-sm text-muted-foreground">Pre-configured setups for different business types</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Create Template
        </Button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {onboardingTemplates.map((template) => (
          <Card key={template.id} className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground">{template.name}</CardTitle>
                <div className="flex items-center space-x-2">
                  <Badge variant={template.status === "active" ? "default" : "secondary"}>{template.status}</Badge>
                  <Button variant="ghost" size="sm">
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{template.description}</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge variant="outline">{template.industry}</Badge>
                <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                  <Users className="w-4 h-4" />
                  <span>{template.tenants} tenants</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Included Features</Label>
                <div className="flex flex-wrap gap-1">
                  {template.features.map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <Button variant="outline" size="sm">
                  <Copy className="w-4 h-4 mr-2" />
                  Duplicate
                </Button>
                <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Default Settings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Building2 className="w-5 h-5" />
            <span>Default Tenant Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="defaultPlan">Default Subscription Plan</Label>
              <select
                id="defaultPlan"
                className="w-full p-2 border border-border rounded-md bg-background text-foreground"
                defaultValue="starter"
              >
                <option value="starter">Starter</option>
                <option value="pro">Pro</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="trialPeriod">Trial Period (days)</Label>
              <Input id="trialPeriod" type="number" defaultValue="14" />
            </div>
          </div>

          <div className="space-y-4">
            <Label>Default Features</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <Switch id="enableAnalytics" defaultChecked />
                <Label htmlFor="enableAnalytics">Enable Analytics</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="enableNotifications" defaultChecked />
                <Label htmlFor="enableNotifications">Enable Notifications</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="enableAPI" />
                <Label htmlFor="enableAPI">Enable API Access</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="enableCustomDomain" />
                <Label htmlFor="enableCustomDomain">Enable Custom Domain</Label>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="welcomeMessage">Default Welcome Message</Label>
            <Textarea
              id="welcomeMessage"
              defaultValue="Welcome to ShopSaaS! We're excited to help you grow your business. Get started by setting up your first shop."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="maxShops">Max Shops (Starter Plan)</Label>
              <Input id="maxShops" type="number" defaultValue="1" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxStaff">Max Staff (Starter Plan)</Label>
              <Input id="maxStaff" type="number" defaultValue="5" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Onboarding Flow */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle>Onboarding Flow Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Label>Required Onboarding Steps</Label>
            <div className="space-y-3">
              {[
                { step: "Company Information", required: true, order: 1 },
                { step: "Business Type Selection", required: true, order: 2 },
                { step: "Payment Method", required: false, order: 3 },
                { step: "Team Invitation", required: false, order: 4 },
                { step: "Initial Setup Wizard", required: true, order: 5 },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                      {item.order}
                    </div>
                    <span className="text-sm font-medium text-foreground">{item.step}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch checked={item.required} />
                    <Label className="text-xs text-muted-foreground">Required</Label>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch id="skipOnboarding" />
            <Label htmlFor="skipOnboarding">Allow skipping onboarding for enterprise customers</Label>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
