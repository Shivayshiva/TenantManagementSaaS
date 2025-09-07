"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

export default function CustomerProfilePage() {
  return (
    <div className="space-y-4 max-w-md mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Personal info</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input placeholder="Full name" defaultValue="Prashant" />
          <Input placeholder="Email" defaultValue="prashant@example.com" />
          <Input placeholder="Phone" defaultValue="+91 90000 00000" />
          <Button className="w-full">Save</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Preferences</CardTitle>
          <CardDescription>Notifications, language, theme</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Push notifications</span>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Dark mode</span>
            <Switch />
          </div>
          <Button variant="outline" className="w-full">Manage addresses</Button>
        </CardContent>
      </Card>
    </div>
  )
}


