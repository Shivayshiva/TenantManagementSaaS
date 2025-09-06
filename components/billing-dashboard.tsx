"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RevenueOverview } from "@/components/revenue-overview"
import { PlanManagement } from "@/components/plan-management"
import { InvoiceHistory } from "@/components/invoice-history"
import { CouponManagement } from "@/components/coupon-management"
import { FailedPayments } from "@/components/failed-payments"
import { DollarSign, TrendingUp, AlertTriangle, CreditCard, Plus } from "lucide-react"

const billingStats = [
  {
    title: "Monthly Recurring Revenue",
    value: "$124,750",
    change: "+15.2%",
    trend: "up",
    icon: DollarSign,
    description: "vs last month",
  },
  {
    title: "Annual Recurring Revenue",
    value: "$1,497,000",
    change: "+18.5%",
    trend: "up",
    icon: TrendingUp,
    description: "projected ARR",
  },
  {
    title: "Failed Payments",
    value: "23",
    change: "-12%",
    trend: "down",
    icon: AlertTriangle,
    description: "this month",
  },
  {
    title: "Active Subscriptions",
    value: "1,156",
    change: "+8.3%",
    trend: "up",
    icon: CreditCard,
    description: "paying customers",
  },
]

export function BillingDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Billing & Plans</h1>
          <p className="text-muted-foreground">Manage subscriptions, pricing, and revenue analytics</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Stripe Connected</Badge>
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Create Coupon
          </Button>
        </div>
      </div>

      {/* Billing Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {billingStats.map((stat, index) => (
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

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Revenue Overview</TabsTrigger>
          <TabsTrigger value="plans">Plans & Pricing</TabsTrigger>
          <TabsTrigger value="invoices">Invoice History</TabsTrigger>
          <TabsTrigger value="coupons">Coupons & Discounts</TabsTrigger>
          <TabsTrigger value="failed">Failed Payments</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <RevenueOverview />
        </TabsContent>

        <TabsContent value="plans">
          <PlanManagement />
        </TabsContent>

        <TabsContent value="invoices">
          <InvoiceHistory />
        </TabsContent>

        <TabsContent value="coupons">
          <CouponManagement />
        </TabsContent>

        <TabsContent value="failed">
          <FailedPayments />
        </TabsContent>
      </Tabs>
    </div>
  )
}
