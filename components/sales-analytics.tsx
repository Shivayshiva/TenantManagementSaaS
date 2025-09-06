"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

interface SalesAnalyticsProps {
  selectedTenant: string
}

export function SalesAnalytics({ selectedTenant }: SalesAnalyticsProps) {
  const bestProducts = [
    { name: "iPhone 15", sales: 450, revenue: 450000 },
    { name: "MacBook Pro", sales: 280, revenue: 560000 },
    { name: "AirPods Pro", sales: 320, revenue: 80000 },
    { name: "iPad Air", sales: 200, revenue: 120000 },
    { name: "Apple Watch", sales: 180, revenue: 72000 },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Best Products</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={bestProducts} layout="horizontal">
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={80} />
            <Tooltip />
            <Bar dataKey="sales" fill="hsl(var(--chart-1))" name="Sales Count" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
