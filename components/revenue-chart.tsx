"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const revenueData = [
  { month: "Jan", mrr: 85000, arr: 1020000 },
  { month: "Feb", mrr: 92000, arr: 1104000 },
  { month: "Mar", mrr: 98000, arr: 1176000 },
  { month: "Apr", mrr: 105000, arr: 1260000 },
  { month: "May", mrr: 112000, arr: 1344000 },
  { month: "Jun", mrr: 125000, arr: 1500000 },
]

export function RevenueChart() {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Revenue Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="month" className="text-muted-foreground" fontSize={12} />
              <YAxis className="text-muted-foreground" fontSize={12} tickFormatter={(value) => `$${value / 1000}k`} />
              <Tooltip
                formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                labelStyle={{ color: "hsl(var(--foreground))" }}
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Line type="monotone" dataKey="mrr" stroke="hsl(var(--primary))" strokeWidth={3} name="MRR" />
              <Line type="monotone" dataKey="arr" stroke="hsl(var(--accent))" strokeWidth={3} name="ARR" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
