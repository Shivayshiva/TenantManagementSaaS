import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

const activities = [
  {
    id: 1,
    user: "TechCorp Ltd",
    action: "upgraded to Enterprise plan",
    time: "2 minutes ago",
    type: "upgrade",
    avatar: "TC",
  },
  {
    id: 2,
    user: "RetailShop Inc",
    action: "added 5 new staff members",
    time: "15 minutes ago",
    type: "user",
    avatar: "RS",
  },
  {
    id: 3,
    user: "FoodChain Co",
    action: "processed 1,247 orders",
    time: "1 hour ago",
    type: "activity",
    avatar: "FC",
  },
  {
    id: 4,
    user: "System",
    action: "completed database backup",
    time: "2 hours ago",
    type: "system",
    avatar: "SY",
  },
  {
    id: 5,
    user: "BookStore Ltd",
    action: "requested feature: Inventory Analytics",
    time: "3 hours ago",
    type: "request",
    avatar: "BS",
  },
]

export function RecentActivity() {
  const getActivityBadge = (type: string) => {
    switch (type) {
      case "upgrade":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Upgrade</Badge>
      case "user":
        return <Badge>User</Badge>
      case "activity":
        return <Badge variant="secondary">Activity</Badge>
      case "system":
        return <Badge variant="outline">System</Badge>
      case "request":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Request</Badge>
      default:
        return <Badge variant="outline">Other</Badge>
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-foreground">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80">
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="text-xs">{activity.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">{activity.user}</span> {activity.action}
                    </p>
                    {getActivityBadge(activity.type)}
                  </div>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
