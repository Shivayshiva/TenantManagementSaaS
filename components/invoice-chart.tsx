"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface InvoiceChartProps {
  selectedTenant: string
  timeFilter: "today" | "weekly" | "monthly"
}

export function InvoiceChart({ selectedTenant, timeFilter }: InvoiceChartProps) {
  const data = {
    today: [
      { time: "00-04", count: 12, amount: 2400 },
      { time: "04-08", count: 8, amount: 1600 },
      { time: "08-12", count: 25, amount: 5000 },
      { time: "12-16", count: 35, amount: 7000 },
      { time: "16-20", count: 28, amount: 5600 },
      { time: "20-24", count: 18, amount: 3600 },
    ],
    weekly: [
      { time: "Mon", count: 120, amount: 24000 },
      { time: "Tue", count: 180, amount: 36000 },
      { time: "Wed", count: 150, amount: 30000 },
      { time: "Thu", count: 220, amount: 44000 },
      { time: "Fri", count: 280, amount: 56000 },
      { time: "Sat", count: 200, amount: 40000 },
      { time: "Sun", count: 100, amount: 20000 },
    ],
    monthly: [
      { time: "Jan", count: 4500, amount: 900000 },
      { time: "Feb", count: 5200, amount: 1040000 },
      { time: "Mar", count: 4800, amount: 960000 },
      { time: "Apr", count: 6100, amount: 1220000 },
      { time: "May", count: 5500, amount: 1100000 },
      { time: "Jun", count: 6700, amount: 1340000 },
    ],
  }

  const totalCount = data[timeFilter].reduce((sum, item) => sum + item.count, 0)
  const totalAmount = data[timeFilter].reduce((sum, item) => sum + item.amount, 0)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Invoice Generation</CardTitle>
          <div className="text-right">
            <p className="text-2xl font-bold">{totalCount.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">${totalAmount.toLocaleString()}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data[timeFilter]}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="hsl(var(--primary))" name="Invoice Count" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
