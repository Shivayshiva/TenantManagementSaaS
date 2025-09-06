import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AlertTriangle, Info, CheckCircle, X } from "lucide-react"

const alerts = [
  {
    id: 1,
    title: "High Database Load",
    message: "Database CPU usage is at 85%. Consider scaling up.",
    type: "warning",
    time: "5 minutes ago",
  },
  {
    id: 2,
    title: "Payment Failed",
    message: "TechCorp Ltd payment of $299 failed. Card expired.",
    type: "error",
    time: "1 hour ago",
  },
  {
    id: 3,
    title: "New Feature Request",
    message: "3 tenants requested Multi-currency support.",
    type: "info",
    time: "2 hours ago",
  },
  {
    id: 4,
    title: "Backup Completed",
    message: "Daily backup completed successfully.",
    type: "success",
    time: "3 hours ago",
  },
]

export function AlertsPanel() {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      case "error":
        return <AlertTriangle className="w-4 h-4 text-destructive" />
      case "info":
        return <Info className="w-4 h-4 text-blue-600" />
      case "success":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      default:
        return <Info className="w-4 h-4 text-muted-foreground" />
    }
  }

  const getAlertBadge = (type: string) => {
    switch (type) {
      case "warning":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Warning</Badge>
      case "error":
        return <Badge variant="destructive">Error</Badge>
      case "info":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Info</Badge>
      case "success":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Success</Badge>
      default:
        return <Badge variant="outline">Alert</Badge>
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Alerts & Incidents</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80">
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3 p-3 rounded-lg border border-border">
                {getAlertIcon(alert.type)}
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-foreground">{alert.title}</h4>
                    <div className="flex items-center space-x-2">
                      {getAlertBadge(alert.type)}
                      <Button variant="ghost" size="sm">
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{alert.message}</p>
                  <p className="text-xs text-muted-foreground">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
