import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Users, Building2, DollarSign, Activity } from "lucide-react"

const kpiData = [
  {
    title: "Total Tenants",
    value: "1,247",
    change: "+12%",
    trend: "up",
    icon: Building2,
    description: "vs last month",
  },
  {
    title: "Active Tenants",
    value: "1,156",
    change: "+8%",
    trend: "up",
    icon: Users,
    description: "92.7% of total",
  },
  {
    title: "Monthly Revenue",
    value: "$124,750",
    change: "+15%",
    trend: "up",
    icon: DollarSign,
    description: "MRR growth",
  },
  {
    title: "System Uptime",
    value: "99.98%",
    change: "+0.02%",
    trend: "up",
    icon: Activity,
    description: "Last 30 days",
  },
]

export function KPICards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpiData.map((kpi, index) => (
        <Card key={index} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
            <kpi.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{kpi.value}</div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Badge variant={kpi.trend === "up" ? "default" : "destructive"} className="flex items-center space-x-1">
                {kpi.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                <span>{kpi.change}</span>
              </Badge>
              <span>{kpi.description}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
