"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

const countryData = [
  { country: "United States", tenants: 456, percentage: 36.4, growth: "+12%" },
  { country: "United Kingdom", tenants: 234, percentage: 18.7, growth: "+8%" },
  { country: "Canada", tenants: 156, percentage: 12.4, growth: "+15%" },
  { country: "Australia", tenants: 123, percentage: 9.8, growth: "+6%" },
  { country: "Germany", tenants: 89, percentage: 7.1, growth: "+22%" },
  { country: "France", tenants: 67, percentage: 5.3, growth: "+9%" },
  { country: "Netherlands", tenants: 45, percentage: 3.6, growth: "+18%" },
  { country: "Singapore", tenants: 34, percentage: 2.7, growth: "+25%" },
  { country: "Japan", tenants: 28, percentage: 2.2, growth: "+11%" },
  { country: "Others", tenants: 25, percentage: 2.0, growth: "+14%" },
]

const industryData = [
  { industry: "Retail", tenants: 387, percentage: 30.9, avgRevenue: 156 },
  { industry: "Technology", tenants: 298, percentage: 23.8, avgRevenue: 245 },
  { industry: "Food & Beverage", tenants: 234, percentage: 18.7, avgRevenue: 89 },
  { industry: "Healthcare", tenants: 156, percentage: 12.4, avgRevenue: 198 },
  { industry: "Education", tenants: 123, percentage: 9.8, avgRevenue: 67 },
  { industry: "Manufacturing", tenants: 89, percentage: 7.1, avgRevenue: 134 },
  { industry: "Professional Services", tenants: 67, percentage: 5.3, avgRevenue: 178 },
  { industry: "Others", tenants: 45, percentage: 3.6, avgRevenue: 112 },
]

const activityHeatmap = [
  { hour: "00:00", monday: 12, tuesday: 8, wednesday: 15, thursday: 11, friday: 9, saturday: 25, sunday: 18 },
  { hour: "06:00", monday: 45, tuesday: 52, wednesday: 48, thursday: 51, friday: 47, saturday: 32, sunday: 28 },
  { hour: "12:00", monday: 89, tuesday: 94, wednesday: 87, thursday: 92, friday: 85, saturday: 67, sunday: 54 },
  { hour: "18:00", monday: 67, tuesday: 72, wednesday: 69, thursday: 74, friday: 71, saturday: 89, sunday: 76 },
]

export function UsageHeatmaps() {
  return (
    <div className="space-y-6">
      {/* Geographic Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Active Tenants by Country</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {countryData.map((country, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{country.country}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{country.tenants}</span>
                    <Badge variant="outline" className="text-xs">
                      {country.growth}
                    </Badge>
                  </div>
                </div>
                <Progress value={country.percentage} className="h-2" />
                <div className="text-xs text-muted-foreground">{country.percentage}% of total</div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Tenants by Industry</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {industryData.map((industry, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{industry.industry}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{industry.tenants}</span>
                    <Badge variant="outline" className="text-xs">
                      ${industry.avgRevenue} avg
                    </Badge>
                  </div>
                </div>
                <Progress value={industry.percentage} className="h-2" />
                <div className="text-xs text-muted-foreground">{industry.percentage}% of total</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Activity Heatmap */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Platform Activity Heatmap</CardTitle>
          <p className="text-sm text-muted-foreground">Active tenants by day and time (last 30 days)</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-8 gap-2 mb-4">
                <div className="text-xs font-medium text-muted-foreground">Time</div>
                <div className="text-xs font-medium text-muted-foreground text-center">Mon</div>
                <div className="text-xs font-medium text-muted-foreground text-center">Tue</div>
                <div className="text-xs font-medium text-muted-foreground text-center">Wed</div>
                <div className="text-xs font-medium text-muted-foreground text-center">Thu</div>
                <div className="text-xs font-medium text-muted-foreground text-center">Fri</div>
                <div className="text-xs font-medium text-muted-foreground text-center">Sat</div>
                <div className="text-xs font-medium text-muted-foreground text-center">Sun</div>
              </div>
              {activityHeatmap.map((row, index) => (
                <div key={index} className="grid grid-cols-8 gap-2 mb-2">
                  <div className="text-xs text-muted-foreground py-2">{row.hour}</div>
                  <div
                    className="h-8 rounded flex items-center justify-center text-xs font-medium"
                    style={{
                      backgroundColor: `hsl(var(--primary) / ${row.monday / 100})`,
                      color: row.monday > 50 ? "white" : "hsl(var(--foreground))",
                    }}
                  >
                    {row.monday}
                  </div>
                  <div
                    className="h-8 rounded flex items-center justify-center text-xs font-medium"
                    style={{
                      backgroundColor: `hsl(var(--primary) / ${row.tuesday / 100})`,
                      color: row.tuesday > 50 ? "white" : "hsl(var(--foreground))",
                    }}
                  >
                    {row.tuesday}
                  </div>
                  <div
                    className="h-8 rounded flex items-center justify-center text-xs font-medium"
                    style={{
                      backgroundColor: `hsl(var(--primary) / ${row.wednesday / 100})`,
                      color: row.wednesday > 50 ? "white" : "hsl(var(--foreground))",
                    }}
                  >
                    {row.wednesday}
                  </div>
                  <div
                    className="h-8 rounded flex items-center justify-center text-xs font-medium"
                    style={{
                      backgroundColor: `hsl(var(--primary) / ${row.thursday / 100})`,
                      color: row.thursday > 50 ? "white" : "hsl(var(--foreground))",
                    }}
                  >
                    {row.thursday}
                  </div>
                  <div
                    className="h-8 rounded flex items-center justify-center text-xs font-medium"
                    style={{
                      backgroundColor: `hsl(var(--primary) / ${row.friday / 100})`,
                      color: row.friday > 50 ? "white" : "hsl(var(--foreground))",
                    }}
                  >
                    {row.friday}
                  </div>
                  <div
                    className="h-8 rounded flex items-center justify-center text-xs font-medium"
                    style={{
                      backgroundColor: `hsl(var(--primary) / ${row.saturday / 100})`,
                      color: row.saturday > 50 ? "white" : "hsl(var(--foreground))",
                    }}
                  >
                    {row.saturday}
                  </div>
                  <div
                    className="h-8 rounded flex items-center justify-center text-xs font-medium"
                    style={{
                      backgroundColor: `hsl(var(--primary) / ${row.sunday / 100})`,
                      color: row.sunday > 50 ? "white" : "hsl(var(--foreground))",
                    }}
                  >
                    {row.sunday}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
