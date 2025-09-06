"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { GrowthMetrics } from "@/components/growth-metrics"
import { UsageHeatmaps } from "@/components/usage-heatmaps"
import { TopTenants } from "@/components/top-tenants"
import { SecurityMonitoring } from "@/components/security-monitoring"
import { ReportExports } from "@/components/report-exports"
import { TrendingUp, Users, Globe, Shield, Download, Calendar } from "lucide-react"

const analyticsStats = [
  {
    title: "Growth Rate",
    value: "+12.5%",
    change: "+2.3%",
    trend: "up",
    icon: TrendingUp,
    description: "Monthly tenant growth",
  },
  {
    title: "Churn Rate",
    value: "6.2%",
    change: "-1.1%",
    trend: "down",
    icon: Users,
    description: "Monthly churn rate",
  },
  {
    title: "Global Reach",
    value: "47",
    change: "+3",
    trend: "up",
    icon: Globe,
    description: "Countries served",
  },
  {
    title: "Security Score",
    value: "98.5%",
    change: "+0.2%",
    trend: "up",
    icon: Shield,
    description: "Platform security rating",
  },
]

export function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics & Reports</h1>
          <p className="text-muted-foreground">Comprehensive insights into platform performance and usage</p>
        </div>
        <div className="flex items-center space-x-3">
          <Select defaultValue="30d">
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Custom Range
          </Button>
          <Button className="bg-primary hover:bg-primary/90">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Analytics Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {analyticsStats.map((stat, index) => (
          <Card key={index} className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Badge variant={stat.trend === "up" ? "default" : stat.trend === "down" ? "secondary" : "destructive"}>
                  {stat.change}
                </Badge>
                <span>{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="growth" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="growth">Growth Metrics</TabsTrigger>
          <TabsTrigger value="usage">Usage Heatmaps</TabsTrigger>
          <TabsTrigger value="tenants">Top Tenants</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="exports">Export Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="growth">
          <GrowthMetrics />
        </TabsContent>

        <TabsContent value="usage">
          <UsageHeatmaps />
        </TabsContent>

        <TabsContent value="tenants">
          <TopTenants />
        </TabsContent>

        <TabsContent value="security">
          <SecurityMonitoring />
        </TabsContent>

        <TabsContent value="exports">
          <ReportExports />
        </TabsContent>
      </Tabs>
    </div>
  )
}
