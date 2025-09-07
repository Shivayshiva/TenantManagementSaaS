import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"

export default function TasksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Tasks & Schedule</h1>
        <p className="text-muted-foreground">Assigned tasks, shifts and reminders</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Calendar</CardTitle>
            <CardDescription>View shifts and delivery slots</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar mode="single" selected={new Date()} className="rounded-md border" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Assigned Tasks</CardTitle>
            <CardDescription>From tenant admin</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">No tasks assigned.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


