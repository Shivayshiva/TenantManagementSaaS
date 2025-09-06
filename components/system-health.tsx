import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Server, Database, Zap, AlertTriangle } from "lucide-react"

const healthMetrics = [
  {
    name: "Database Load",
    value: 68,
    status: "good",
    icon: Database,
  },
  {
    name: "Queue Length",
    value: 23,
    status: "good",
    icon: Zap,
  },
  {
    name: "Error Rate",
    value: 2,
    status: "excellent",
    icon: AlertTriangle,
  },
  {
    name: "Server Load",
    value: 45,
    status: "good",
    icon: Server,
  },
]

export function SystemHealth() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "bg-green-500"
      case "good":
        return "bg-primary"
      case "warning":
        return "bg-yellow-500"
      case "critical":
        return "bg-destructive"
      default:
        return "bg-muted"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "excellent":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Excellent</Badge>
      case "good":
        return <Badge>Good</Badge>
      case "warning":
        return <Badge variant="secondary">Warning</Badge>
      case "critical":
        return <Badge variant="destructive">Critical</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">System Health</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {healthMetrics.map((metric, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <metric.icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{metric.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">{metric.value}%</span>
                {getStatusBadge(metric.status)}
              </div>
            </div>
            <Progress
              value={metric.value}
              className="h-2"
              // @ts-ignore
              style={{ "--progress-background": `hsl(var(--${getStatusColor(metric.status).replace("bg-", "")}))` }}
            />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
