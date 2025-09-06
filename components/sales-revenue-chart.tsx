"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface SalesRevenueChartProps {
  selectedTenant: string
  timeFilter: "today" | "weekly" | "monthly"
  onTimeFilterChange: (filter: "today" | "weekly" | "monthly") => void
}

export function SalesRevenueChart({ selectedTenant, timeFilter, onTimeFilterChange }: SalesRevenueChartProps) {
  const data = {
    today: [
      { time: "00:00", sales: 120, revenue: 2400 },
      { time: "04:00", sales: 80, revenue: 1600 },
      { time: "08:00", sales: 200, revenue: 4000 },
      { time: "12:00", sales: 350, revenue: 7000 },
      { time: "16:00", sales: 280, revenue: 5600 },
      { time: "20:00", sales: 180, revenue: 3600 },
    ],
    weekly: [
      { time: "Mon", sales: 1200, revenue: 24000 },
      { time: "Tue", sales: 1800, revenue: 36000 },
      { time: "Wed", sales: 1500, revenue: 30000 },
      { time: "Thu", sales: 2200, revenue: 44000 },
      { time: "Fri", sales: 2800, revenue: 56000 },
      { time: "Sat", sales: 3200, revenue: 64000 },
      { time: "Sun", sales: 2100, revenue: 42000 },
    ],
    monthly: [
      { time: "Jan", sales: 45000, revenue: 900000 },
      { time: "Feb", sales: 52000, revenue: 1040000 },
      { time: "Mar", sales: 48000, revenue: 960000 },
      { time: "Apr", sales: 61000, revenue: 1220000 },
      { time: "May", sales: 55000, revenue: 1100000 },
      { time: "Jun", sales: 67000, revenue: 1340000 },
    ],
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Sales & Revenue Trend</CardTitle>
          <div className="flex gap-2">
            <Button
              variant={timeFilter === "today" ? "default" : "outline"}
              size="sm"
              onClick={() => onTimeFilterChange("today")}
            >
              Today
            </Button>
            <Button
              variant={timeFilter === "weekly" ? "default" : "outline"}
              size="sm"
              onClick={() => onTimeFilterChange("weekly")}
            >
              Weekly
            </Button>
            <Button
              variant={timeFilter === "monthly" ? "default" : "outline"}
              size="sm"
              onClick={() => onTimeFilterChange("monthly")}
            >
              Monthly
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data[timeFilter]}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="sales" stroke="hsl(var(--primary))" strokeWidth={2} name="Sales Count" />
            <Line type="monotone" dataKey="revenue" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Revenue ($)" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
