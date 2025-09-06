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
  Flag,
  Users,
  Target,
  TrendingUp,
  Eye,
  Settings,
  Filter,
  BarChart3,
} from "lucide-react"

const mockFeatureFlags = [
  {
    id: "1",
    name: "advanced_analytics",
    displayName: "Advanced Analytics Dashboard",
    description: "Enhanced analytics with custom reports and data visualization",
    status: "active",
    rolloutPercentage: 75,
    targetAudience: "Pro & Enterprise",
    createdBy: "Sarah Johnson",
    createdAt: "2024-01-10",
    lastModified: "2024-01-15",
    environments: ["production", "staging"],
    tenantCount: 45,
    userCount: 1250,
  },
  {
    id: "2",
    name: "multi_currency_support",
    displayName: "Multi-Currency Support",
    description: "Support for multiple currencies in shop transactions",
    status: "testing",
    rolloutPercentage: 25,
    targetAudience: "Enterprise Only",
    createdBy: "Mike Wilson",
    createdAt: "2024-01-08",
    lastModified: "2024-01-14",
    environments: ["staging"],
    tenantCount: 12,
    userCount: 340,
  },
  {
    id: "3",
    name: "ai_inventory_predictions",
    displayName: "AI Inventory Predictions",
    description: "Machine learning powered inventory forecasting",
    status: "inactive",
    rolloutPercentage: 0,
    targetAudience: "Beta Users",
    createdBy: "John Smith",
    createdAt: "2024-01-05",
    lastModified: "2024-01-12",
    environments: ["development"],
    tenantCount: 0,
    userCount: 0,
  },
]

const mockExperiments = [
  {
    id: "1",
    name: "checkout_flow_v2",
    displayName: "Checkout Flow V2",
    description: "A/B test for simplified checkout process",
    status: "running",
    variants: [
      { name: "Control", percentage: 50, conversions: 12.5 },
      { name: "Variant A", percentage: 50, conversions: 15.2 },
    ],
    startDate: "2024-01-10",
    endDate: "2024-02-10",
    participants: 2500,
    significance: 85,
  },
  {
    id: "2",
    name: "pricing_page_layout",
    displayName: "Pricing Page Layout",
    description: "Testing different pricing page designs",
    status: "completed",
    variants: [
      { name: "Original", percentage: 33, conversions: 8.3 },
      { name: "Cards Layout", percentage: 33, conversions: 11.7 },
      { name: "Table Layout", percentage: 34, conversions: 9.1 },
    ],
    startDate: "2023-12-15",
    endDate: "2024-01-15",
    participants: 5200,
    significance: 95,
  },
]

export function FeatureFlags() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedEnvironment, setSelectedEnvironment] = useState("all")
  const [activeTab, setActiveTab] = useState("flags")

  const filteredFlags = mockFeatureFlags.filter((flag) => {
    const matchesSearch =
      flag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      flag.displayName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || flag.status === selectedStatus
    const matchesEnvironment = selectedEnvironment === "all" || flag.environments.includes(selectedEnvironment)
    return matchesSearch && matchesStatus && matchesEnvironment
  })

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Feature Flags</h2>
          <p className="text-muted-foreground">Control feature rollouts and manage A/B experiments</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Flag
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Create Feature Flag</DialogTitle>
                <DialogDescription>Set up a new feature flag for controlled rollouts</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="flag-name">Flag Name</Label>
                  <Input id="flag-name" placeholder="e.g., new_dashboard_ui" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="display-name">Display Name</Label>
                  <Input id="display-name" placeholder="e.g., New Dashboard UI" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" placeholder="Describe what this feature does..." />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="target-audience">Target Audience</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select target audience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Users</SelectItem>
                      <SelectItem value="pro">Pro Users</SelectItem>
                      <SelectItem value="enterprise">Enterprise Only</SelectItem>
                      <SelectItem value="beta">Beta Users</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="environment">Environment</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select environment" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="development">Development</SelectItem>
                      <SelectItem value="staging">Staging</SelectItem>
                      <SelectItem value="production">Production</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline">Cancel</Button>
                <Button>Create Flag</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="flags" className="flex items-center gap-2">
            <Flag className="h-4 w-4" />
            Feature Flags
          </TabsTrigger>
          <TabsTrigger value="experiments" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            A/B Experiments
          </TabsTrigger>
        </TabsList>

        <TabsContent value="flags" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Feature Flags</CardTitle>
                  <CardDescription>Manage feature rollouts and toggles</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search flags..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 w-[250px]"
                    />
                  </div>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-[120px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="testing">Testing</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={selectedEnvironment} onValueChange={setSelectedEnvironment}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Environments</SelectItem>
                      <SelectItem value="production">Production</SelectItem>
                      <SelectItem value="staging">Staging</SelectItem>
                      <SelectItem value="development">Development</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredFlags.map((flag) => (
                  <Card key={flag.id} className="border-l-4 border-l-primary/20">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-foreground">{flag.displayName}</h3>
                            <Badge
                              variant={
                                flag.status === "active"
                                  ? "default"
                                  : flag.status === "testing"
                                    ? "secondary"
                                    : "outline"
                              }
                            >
                              {flag.status}
                            </Badge>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Users className="h-3 w-3" />
                              {flag.tenantCount} tenants
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">{flag.description}</p>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>Target: {flag.targetAudience}</span>
                            <span>Created: {flag.createdAt}</span>
                            <span>By: {flag.createdBy}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm font-medium">{flag.rolloutPercentage}% Rollout</div>
                            <Progress value={flag.rolloutPercentage} className="w-20 h-2 mt-1" />
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch checked={flag.status === "active"} />
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Settings className="h-4 w-4 mr-2" />
                                  Edit Flag
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <TrendingUp className="h-4 w-4 mr-2" />
                                  View Analytics
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">Delete Flag</DropdownMenuItem>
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

        <TabsContent value="experiments" className="space-y-4">
          <div className="grid gap-4">
            {mockExperiments.map((experiment) => (
              <Card key={experiment.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{experiment.displayName}</CardTitle>
                      <CardDescription>{experiment.description}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={experiment.status === "running" ? "default" : "secondary"}>
                        {experiment.status}
                      </Badge>
                      <Badge variant="outline">{experiment.significance}% significance</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{experiment.participants}</div>
                      <div className="text-xs text-muted-foreground">Participants</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{experiment.variants.length}</div>
                      <div className="text-xs text-muted-foreground">Variants</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{experiment.startDate}</div>
                      <div className="text-xs text-muted-foreground">Start Date</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{experiment.endDate}</div>
                      <div className="text-xs text-muted-foreground">End Date</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {experiment.variants.map((variant, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="font-medium">{variant.name}</div>
                          <Badge variant="outline">{variant.percentage}%</Badge>
                        </div>
                        <div className="text-right">
                          <div className="font-medium text-primary">{variant.conversions}%</div>
                          <div className="text-xs text-muted-foreground">Conversion Rate</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
