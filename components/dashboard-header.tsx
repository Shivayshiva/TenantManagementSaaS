import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, Search, Settings } from "lucide-react"

export function DashboardHeader() {
  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <h1 className="text-2xl font-semibold text-foreground">SuperAdmin Dashboard</h1>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Search tenants, users..." className="pl-10 w-64" />
        </div>

        <Button variant="ghost" size="sm">
          <Bell className="w-5 h-5" />
        </Button>

        <Button variant="ghost" size="sm">
          <Settings className="w-5 h-5" />
        </Button>

        <Avatar>
          <AvatarImage src="/admin-avatar.png" />
          <AvatarFallback>SA</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
