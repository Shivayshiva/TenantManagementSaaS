"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"

const growthData = [
  { week: "W1", newTenants: 12, churnedTenants: 3, netGrowth: 9, totalTenants: 1156 },
  { week: "W2", newTenants: 18, churnedTenants: 5, netGrowth: 13, totalTenants: 1169 },
  { week: "W3", newTenants: 15, churnedTenants: 2, netGrowth: 13, totalTenants: 1182 },
  { week: "W4", newTenants: 22, churnedTenants: 7, netGrowth: 15, totalTenants: 1197 },
  { week: "W5", newTenants: 19, churnedTenants: 4, netGrowth: 15, totalTenants: 1212 },
  { week: "W6", newTenants: 25, churnedTenants: 6, netGrowth: 19, totalTenants: 1231 },
  { week: "W7", newTenants: 21, churnedTenants: 3, netGrowth: 18, totalTenants: 1249 },
  { week: "W8", newTenants: 16, churnedTenants: 8, netGrowth: 8, totalTenants: 1257 },
]

const churnReasons = [
  { reason: "Price too high", count: 45, percentage: 32 },
  { reason: "Missing features", count: 28, percentage: 20 },
  { reason: "Poor support", count: 21, percentage: 15 },
  { reason: "Technical issues", count: 18, percentage: 13 },
  { reason: "Competitor switch", count: 15, percentage: 11 },
  { reason: "Business closure", count: 13, percentage: 9 },
]

export function GrowthMetrics() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Weekly Growth Trend */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Weekly Growth Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="week" className="text-muted-foreground" fontSize={12} />
                <YAxis className="text-muted-foreground" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="totalTenants"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.1}
                  strokeWidth={2}
                  name="Total Tenants"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* New vs Churned Tenants */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">New vs Churned Tenants</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="week" className="text-muted-foreground" fontSize={12} />
                <YAxis className="text-muted-foreground" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="newTenants" fill="hsl(var(--primary))" name="New Tenants" />
                <Bar dataKey="churnedTenants" fill="hsl(var(--destructive))" name="Churned Tenants" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Net Growth */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Net Growth Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="week" className="text-muted-foreground" fontSize={12} />
                <YAxis className="text-muted-foreground" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="netGrowth"
                  stroke="hsl(var(--accent))"
                  strokeWidth={3}
                  name="Net Growth"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Churn Reasons */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Top Churn Reasons</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {churnReasons.map((reason, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{reason.reason}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{reason.count}</span>
                    <span className="text-sm font-medium text-foreground">{reason.percentage}%</span>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: `${reason.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
