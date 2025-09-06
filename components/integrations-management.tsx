"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  Plus,
  MoreHorizontal,
  Plug,
  Settings,
  Activity,
  AlertCircle,
  CheckCircle,
  Clock,
  Zap,
  Database,
  CreditCard,
  Mail,
  MessageSquare,
  Truck,
  BarChart3,
  Shield,
  Key,
  RefreshCw,
} from "lucide-react"

const mockIntegrations = [
  {
    id: "1",
    name: "Stripe",
    category: "Payment Processing",
    description: "Accept payments and manage subscriptions",
    status: "connected",
    version: "2023-10-16",
    tenantCount: 45,
    lastSync: "2024-01-15 14:30",
    health: "healthy",
    icon: CreditCard,
    color: "text-blue-600",
    config: {
      webhookUrl: "https://api.platform.com/webhooks/stripe",
      apiVersion: "2023-10-16",
      features: ["payments", "subscriptions", "invoicing"],
    },
  },
  {
    id: "2",
    name: "SendGrid",
    category: "Email Service",
    description: "Transactional and marketing email delivery",
    status: "connected",
    version: "v3",
    tenantCount: 38,
    lastSync: "2024-01-15 14:25",
    health: "healthy",
    icon: Mail,
    color: "text-green-600",
    config: {
      apiKey: "SG.***************",
      domain: "mail.platform.com",
      features: ["transactional", "templates", "analytics"],
    },
  },
  {
    id: "3",
    name: "Twilio",
    category: "SMS Service",
    description: "SMS notifications and two-factor authentication",
    status: "error",
    version: "2010-04-01",
    tenantCount: 22,
    lastSync: "2024-01-15 12:15",
    health: "degraded",
    icon: MessageSquare,
    color: "text-red-600",
    config: {
      accountSid: "AC***************",
      authToken: "***************",
      features: ["sms", "voice", "verify"],
    },
  },
  {
    id: "4",
    name: "ShipStation",
    category: "Shipping",
    description: "Order fulfillment and shipping management",
    status: "connected",
    version: "v1",
    tenantCount: 15,
    lastSync: "2024-01-15 14:20",
    health: "healthy",
    icon: Truck,
    color: "text-orange-600",
    config: {
      apiKey: "***************",
      apiSecret: "***************",
      features: ["orders", "tracking", "labels"],
    },
  },
  {
    id: "5",
    name: "Google Analytics",
    category: "Analytics",
    description: "Web analytics and user behavior tracking",
    status: "pending",
    version: "GA4",
    tenantCount: 0,
    lastSync: "Never",
    health: "unknown",
    icon: BarChart3,
    color: "text-yellow-600",
    config: {
      measurementId: "G-***************",
      features: ["tracking", "events", "conversions"],
    },
  },
]

const mockWebhooks = [
  {
    id: "1",
    name: "Order Created",
    url: "https://api.platform.com/webhooks/orders/created",
    events: ["order.created", "order.updated"],
    status: "active",
    lastTriggered: "2024-01-15 14:30",
    successRate: 98.5,
    totalCalls: 1250,
  },
  {
    id: "2",
    name: "Payment Processed",
    url: "https://api.platform.com/webhooks/payments/processed",
    events: ["payment.succeeded", "payment.failed"],
    status: "active",
    lastTriggered: "2024-01-15 14:25",
    successRate: 99.2,
    totalCalls: 890,
  },
  {
    id: "3",
    name: "User Registration",
    url: "https://api.platform.com/webhooks/users/registered",
    events: ["user.created", "user.verified"],
    status: "inactive",
    lastTriggered: "2024-01-14 16:45",
    successRate: 95.8,
    totalCalls: 340,
  },
]

const categoryIcons = {
  "Payment Processing": CreditCard,
  "Email Service": Mail,
  "SMS Service": MessageSquare,
  Shipping: Truck,
  Analytics: BarChart3,
  Authentication: Shield,
  Database: Database,
}

export function IntegrationsManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [activeTab, setActiveTab] = useState("integrations")

  const filteredIntegrations = mockIntegrations.filter((integration) => {
    const matchesSearch =
      integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      integration.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || integration.category === selectedCategory
    const matchesStatus = selectedStatus === "all" || integration.status === selectedStatus
    return matchesSearch && matchesCategory && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "default"
      case "error":
        return "destructive"
      case "pending":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getHealthIcon = (health: string) => {
    switch (health) {
      case "healthy":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "degraded":
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      case "unknown":
        return <Clock className="h-4 w-4 text-gray-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-red-500" />
    }
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Integrations</h2>
          <p className="text-muted-foreground">Manage third-party services and API connections</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Sync All
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Integration
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Add New Integration</DialogTitle>
                <DialogDescription>Connect a new third-party service to your platform</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="service">Service</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="stripe">Stripe (Payments)</SelectItem>
                      <SelectItem value="paypal">PayPal (Payments)</SelectItem>
                      <SelectItem value="mailgun">Mailgun (Email)</SelectItem>
                      <SelectItem value="aws-ses">AWS SES (Email)</SelectItem>
                      <SelectItem value="fedex">FedEx (Shipping)</SelectItem>
                      <SelectItem value="ups">UPS (Shipping)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="api-key">API Key</Label>
                  <Input id="api-key" type="password" placeholder="Enter API key" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="webhook-url">Webhook URL (Optional)</Label>
                  <Input id="webhook-url" placeholder="https://your-app.com/webhooks" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe how this integration will be used..." />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Connect Integration</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="integrations" className="flex items-center gap-2">
            <Plug className="h-4 w-4" />
            Integrations
          </TabsTrigger>
          <TabsTrigger value="webhooks" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Webhooks
          </TabsTrigger>
          <TabsTrigger value="api-keys" className="flex items-center gap-2">
            <Key className="h-4 w-4" />
            API Keys
          </TabsTrigger>
        </TabsList>

        <TabsContent value="integrations" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Connected Services</CardTitle>
                  <CardDescription>Manage your third-party integrations and their configurations</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search integrations..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 w-[250px]"
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="Payment Processing">Payments</SelectItem>
                      <SelectItem value="Email Service">Email</SelectItem>
                      <SelectItem value="SMS Service">SMS</SelectItem>
                      <SelectItem value="Shipping">Shipping</SelectItem>
                      <SelectItem value="Analytics">Analytics</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-[120px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="connected">Connected</SelectItem>
                      <SelectItem value="error">Error</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredIntegrations.map((integration) => {
                  const IconComponent = integration.icon
                  return (
                    <Card key={integration.id} className="relative">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg bg-muted ${integration.color}`}>
                              <IconComponent className="h-5 w-5" />
                            </div>
                            <div>
                              <CardTitle className="text-base">{integration.name}</CardTitle>
                              <CardDescription className="text-xs">{integration.category}</CardDescription>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {getHealthIcon(integration.health)}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Settings className="h-4 w-4 mr-2" />
                                  Configure
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Activity className="h-4 w-4 mr-2" />
                                  View Logs
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <RefreshCw className="h-4 w-4 mr-2" />
                                  Test Connection
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">Disconnect</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm text-muted-foreground">{integration.description}</p>
                        <div className="flex items-center justify-between">
                          <Badge variant={getStatusColor(integration.status) as any}>{integration.status}</Badge>
                          <span className="text-xs text-muted-foreground">{integration.tenantCount} tenants</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          <div>Version: {integration.version}</div>
                          <div>Last sync: {integration.lastSync}</div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {integration.config.features.slice(0, 2).map((feature) => (
                            <Badge key={feature} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                          {integration.config.features.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{integration.config.features.length - 2}
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="webhooks" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Webhook Endpoints</CardTitle>
                  <CardDescription>Manage webhook configurations and monitor delivery status</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Webhook
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockWebhooks.map((webhook) => (
                  <Card key={webhook.id} className="border-l-4 border-l-primary/20">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold">{webhook.name}</h3>
                            <Badge variant={webhook.status === "active" ? "default" : "secondary"}>
                              {webhook.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{webhook.url}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>Events: {webhook.events.join(", ")}</span>
                            <span>Last triggered: {webhook.lastTriggered}</span>
                            <span>Total calls: {webhook.totalCalls}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm font-medium">{webhook.successRate}%</div>
                            <div className="text-xs text-muted-foreground">Success rate</div>
                            <Progress value={webhook.successRate} className="w-16 h-2 mt-1" />
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch checked={webhook.status === "active"} />
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>Edit Webhook</DropdownMenuItem>
                                <DropdownMenuItem>View Logs</DropdownMenuItem>
                                <DropdownMenuItem>Test Webhook</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api-keys" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>API Keys</CardTitle>
                  <CardDescription>Manage API keys for platform access and integrations</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Generate Key
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Platform API Key</CardTitle>
                      <CardDescription className="text-xs">Full platform access for integrations</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="font-mono text-sm bg-muted p-2 rounded mb-3">pk_live_***************</div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Created: 2024-01-01</span>
                        <span>Last used: 2024-01-15</span>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm">Webhook Secret</CardTitle>
                      <CardDescription className="text-xs">Secret for webhook signature verification</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="font-mono text-sm bg-muted p-2 rounded mb-3">whsec_***************</div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Created: 2024-01-01</span>
                        <span>Rotated: Never</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
