"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface StaffActivityLogProps {
  selectedTenant: string
}

export function StaffActivityLog({ selectedTenant }: StaffActivityLogProps) {
  const activities = [
    {
      user: "Sarah Johnson",
      action: "Created new product",
      time: "5 min ago",
      avatar: "/admin-avatar.png",
    },
    {
      user: "Mike Chen",
      action: "Updated inventory",
      time: "12 min ago",
      avatar: "/admin-avatar.png",
    },
    {
      user: "Emily Davis",
      action: "Processed order #12345",
      time: "18 min ago",
      avatar: "/admin-avatar.png",
    },
    {
      user: "Alex Rodriguez",
      action: "Added new customer",
      time: "25 min ago",
      avatar: "/admin-avatar.png",
    },
    {
      user: "Lisa Wang",
      action: "Generated report",
      time: "32 min ago",
      avatar: "/admin-avatar.png",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Staff Activity Log</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
              <Avatar className="h-8 w-8">
                <AvatarImage src={activity.avatar || "/placeholder.svg"} />
                <AvatarFallback>
                  {activity.user
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm font-medium">{activity.user}</p>
                <p className="text-xs text-muted-foreground">{activity.action}</p>
              </div>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
