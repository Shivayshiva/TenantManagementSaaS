"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { TrendingUp, TrendingDown, Crown, Star } from "lucide-react"

const topTenants = [
  {
    rank: 1,
    name: "TechCorp Ltd",
    plan: "Enterprise",
    revenue: 3588,
    growth: "+23%",
    trend: "up",
    shops: 12,
    staff: 45,
    customers: 2847,
    tier: "platinum",
  },
  {
    rank: 2,
    name: "GlobalRetail Inc",
    plan: "Enterprise",
    revenue: 2994,
    growth: "+18%",
    trend: "up",
    shops: 8,
    staff: 32,
    customers: 1956,
    tier: "platinum",
  },
  {
    rank: 3,
    name: "MegaStore Co",
    plan: "Enterprise",
    revenue: 2691,
    growth: "+15%",
    trend: "up",
    shops: 15,
    staff: 67,
    customers: 3421,
    tier: "gold",
  },
  {
    rank: 4,
    name: "FashionHub Ltd",
    plan: "Pro",
    revenue: 1485,
    growth: "+12%",
    trend: "up",
    shops: 5,
    staff: 18,
    customers: 1234,
    tier: "gold",
  },
  {
    rank: 5,
    name: "BookWorld Inc",
    plan: "Pro",
    revenue: 1188,
    growth: "-3%",
    trend: "down",
    shops: 7,
    staff: 23,
    customers: 876,
    tier: "silver",
  },
  {
    rank: 6,
    name: "SportGear Co",
    plan: "Pro",
    revenue: 1089,
    growth: "+8%",
    trend: "up",
    shops: 4,
    staff: 15,
    customers: 654,
    tier: "silver",
  },
  {
    rank: 7,
    name: "HomeDecor Ltd",
    plan: "Pro",
    revenue: 891,
    growth: "+5%",
    trend: "up",
    shops: 3,
    staff: 12,
    customers: 543,
    tier: "silver",
  },
  {
    rank: 8,
    name: "PetSupplies Inc",
    plan: "Starter",
    revenue: 348,
    growth: "+28%",
    trend: "up",
    shops: 2,
    staff: 6,
    customers: 234,
    tier: "bronze",
  },
]

export function TopTenants() {
  const getTierBadge = (tier: string) => {
    switch (tier) {
      case "platinum":
        return (
          <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">
            <Crown className="w-3 h-3 mr-1" />
            Platinum
          </Badge>
        )
      case "gold":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            <Star className="w-3 h-3 mr-1" />
            Gold
          </Badge>
        )
      case "silver":
        return <Badge variant="secondary">Silver</Badge>
      case "bronze":
        return <Badge variant="outline">Bronze</Badge>
      default:
        return <Badge variant="outline">{tier}</Badge>
    }
  }

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case "Enterprise":
        return <Badge>Enterprise</Badge>
      case "Pro":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Pro</Badge>
      case "Starter":
        return <Badge variant="secondary">Starter</Badge>
      default:
        return <Badge variant="outline">{plan}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Revenue Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Top 10 Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">$14,274</div>
            <p className="text-xs text-muted-foreground">Monthly total</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">+13.4%</div>
            <p className="text-xs text-muted-foreground">Month over month</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Platinum Tier</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">2</div>
            <p className="text-xs text-muted-foreground">High-value customers</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">11,765</div>
            <p className="text-xs text-muted-foreground">Across top tenants</p>
          </CardContent>
        </Card>
      </div>

      {/* Top Tenants Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Top Paying Tenants</CardTitle>
          <p className="text-sm text-muted-foreground">Ranked by monthly recurring revenue</p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rank</TableHead>
                <TableHead>Tenant</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Growth</TableHead>
                <TableHead>Usage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topTenants.map((tenant) => (
                <TableRow key={tenant.rank}>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                        {tenant.rank}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarFallback>{tenant.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-foreground">{tenant.name}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{getPlanBadge(tenant.plan)}</TableCell>
                  <TableCell>{getTierBadge(tenant.tier)}</TableCell>
                  <TableCell className="font-medium">${tenant.revenue.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      {tenant.trend === "up" ? (
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-600" />
                      )}
                      <span
                        className={`text-sm font-medium ${tenant.trend === "up" ? "text-green-600" : "text-red-600"}`}
                      >
                        {tenant.growth}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-muted-foreground">
                      {tenant.shops} shops • {tenant.staff} staff • {tenant.customers.toLocaleString()} customers
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
