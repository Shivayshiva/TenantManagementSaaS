"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
  Search,
  Download,
  Filter,
  CalendarIcon,
  Shield,
  Activity,
  AlertTriangle,
  Eye,
  Settings,
  Users,
  Database,
  CreditCard,
  FileText,
  Clock,
} from "lucide-react"
import { format } from "date-fns"

const mockAuditLogs = [
  {
    id: "1",
    timestamp: "2024-01-15 14:30:25",
    user: "John Smith",
    userEmail: "john@acmeshop.com",
    tenant: "ACME Shop",
    action: "USER_LOGIN",
    resource: "Authentication",
    details: "Successful login from IP 192.168.1.100",
    severity: "info",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    category: "authentication",
  },
  {
    id: "2",
    timestamp: "2024-01-15 14:25:12",
    user: "Sarah Johnson",
    userEmail: "sarah@techstore.com",
    tenant: "Tech Store Pro",
    action: "TENANT_SETTINGS_UPDATED",
    resource: "Tenant Configuration",
    details: "Updated payment gateway settings",
    severity: "medium",
    ipAddress: "10.0.0.45",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    category: "configuration",
  },
  {
    id: "3",
    timestamp: "2024-01-15 14:20:08",
    user: "System",
    userEmail: "system@platform.com",
    tenant: "Platform",
    action: "BILLING_PAYMENT_FAILED",
    resource: "Billing System",
    details: "Payment failed for tenant Fashion Hub - insufficient funds",
    severity: "high",
    ipAddress: "N/A",
    userAgent: "System Process",
    category: "billing",
  },
  {
    id: "4",
    timestamp: "2024-01-15 14:15:33",
    user: "Mike Wilson",
    userEmail: "mike@fashionhub.com",
    tenant: "Fashion Hub",
    action: "USER_CREATED",
    resource: "User Management",
    details: "Created new staff user: jane.doe@fashionhub.com",
    severity: "info",
    ipAddress: "203.0.113.42",
    userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36",
    category: "user_management",
  },
  {
    id: "5",
    timestamp: "2024-01-15 14:10:17",
    user: "Admin",
    userEmail: "admin@platform.com",
    tenant: "Platform",
    action: "FEATURE_FLAG_TOGGLED",
    resource: "Feature Management",
    details: "Enabled 'advanced_analytics' for Pro tier tenants",
    severity: "medium",
    ipAddress: "172.16.0.10",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    category: "feature_management",
  },
]

const mockSecurityEvents = [
  {
    id: "1",
    timestamp: "2024-01-15 14:35:00",
    type: "FAILED_LOGIN_ATTEMPTS",
    severity: "high",
    description: "5 failed login attempts from IP 203.0.113.195",
    user: "unknown@example.com",
    ipAddress: "203.0.113.195",
    status: "blocked",
  },
  {
    id: "2",
    timestamp: "2024-01-15 14:20:00",
    type: "SUSPICIOUS_API_ACTIVITY",
    severity: "medium",
    description: "Unusual API request pattern detected",
    user: "api_user@techstore.com",
    ipAddress: "198.51.100.42",
    status: "monitoring",
  },
  {
    id: "3",
    timestamp: "2024-01-15 14:05:00",
    type: "PRIVILEGE_ESCALATION",
    severity: "critical",
    description: "User attempted to access admin endpoints",
    user: "staff@acmeshop.com",
    ipAddress: "192.168.1.150",
    status: "investigated",
  },
]

const categoryIcons = {
  authentication: Shield,
  configuration: Settings,
  billing: CreditCard,
  user_management: Users,
  feature_management: Activity,
  database: Database,
  system: FileText,
}

export function AuditLogs() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedSeverity, setSelectedSeverity] = useState("all")
  const [selectedTenant, setSelectedTenant] = useState("all")
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})
  const [activeTab, setActiveTab] = useState("logs")

  const filteredLogs = mockAuditLogs.filter((log) => {
    const matchesSearch =
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || log.category === selectedCategory
    const matchesSeverity = selectedSeverity === "all" || log.severity === selectedSeverity
    const matchesTenant = selectedTenant === "all" || log.tenant === selectedTenant
    return matchesSearch && matchesCategory && matchesSeverity && matchesTenant
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "destructive"
      case "high":
        return "destructive"
      case "medium":
        return "secondary"
      case "info":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <div className="flex-1 space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Audit Logs</h2>
          <p className="text-muted-foreground">Monitor system activities and security events</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Logs
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Advanced Filters
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Advanced Filters</DialogTitle>
                <DialogDescription>Set up detailed filtering criteria for audit logs</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label>Date Range</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="justify-start text-left font-normal bg-transparent">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {dateRange.from ? (
                          dateRange.to ? (
                            <>
                              {format(dateRange.from, "LLL dd, y")} - {format(dateRange.to, "LLL dd, y")}
                            </>
                          ) : (
                            format(dateRange.from, "LLL dd, y")
                          )
                        ) : (
                          <span>Pick a date range</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={dateRange.from}
                        selected={dateRange}
                        onSelect={setDateRange}
                        numberOfMonths={2}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="grid gap-2">
                  <Label>IP Address</Label>
                  <Input placeholder="e.g., 192.168.1.100" />
                </div>
                <div className="grid gap-2">
                  <Label>User Agent</Label>
                  <Input placeholder="Filter by browser/client" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline">Reset</Button>
                <Button>Apply Filters</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="logs" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Audit Logs
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security Events
          </TabsTrigger>
        </TabsList>

        <TabsContent value="logs" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>System Activity Logs</CardTitle>
                  <CardDescription>Comprehensive audit trail of all system activities</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search logs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 w-[250px]"
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="authentication">Authentication</SelectItem>
                      <SelectItem value="configuration">Configuration</SelectItem>
                      <SelectItem value="billing">Billing</SelectItem>
                      <SelectItem value="user_management">User Management</SelectItem>
                      <SelectItem value="feature_management">Feature Management</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                    <SelectTrigger className="w-[120px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severity</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="info">Info</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={selectedTenant} onValueChange={setSelectedTenant}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Tenants</SelectItem>
                      <SelectItem value="ACME Shop">ACME Shop</SelectItem>
                      <SelectItem value="Tech Store Pro">Tech Store Pro</SelectItem>
                      <SelectItem value="Fashion Hub">Fashion Hub</SelectItem>
                      <SelectItem value="Platform">Platform</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Resource</TableHead>
                    <TableHead>Tenant</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => {
                    const CategoryIcon = categoryIcons[log.category as keyof typeof categoryIcons] || Activity
                    return (
                      <TableRow key={log.id}>
                        <TableCell className="font-mono text-xs">
                          <div className="flex items-center gap-2">
                            <Clock className="h-3 w-3 text-muted-foreground" />
                            {log.timestamp}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src="/admin-avatar.png" />
                              <AvatarFallback className="text-xs">
                                {log.user
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-medium text-sm">{log.user}</div>
                              <div className="text-xs text-muted-foreground">{log.userEmail}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <CategoryIcon className="h-4 w-4 text-muted-foreground" />
                            <span className="font-mono text-sm">{log.action}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{log.resource}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">
                            {log.tenant}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getSeverityColor(log.severity) as any} className="text-xs">
                            {log.severity.toUpperCase()}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-[300px]">
                          <div className="text-sm text-muted-foreground truncate" title={log.details}>
                            {log.details}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">IP: {log.ipAddress}</div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  Critical Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">3</div>
                <p className="text-xs text-muted-foreground">Last 24 hours</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Shield className="h-4 w-4 text-orange-500" />
                  Failed Logins
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-500">12</div>
                <p className="text-xs text-muted-foreground">Last 24 hours</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Eye className="h-4 w-4 text-blue-500" />
                  Monitoring
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-500">5</div>
                <p className="text-xs text-muted-foreground">Active investigations</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Security Events</CardTitle>
              <CardDescription>Recent security incidents and suspicious activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockSecurityEvents.map((event) => (
                  <div key={event.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          event.severity === "critical"
                            ? "bg-destructive"
                            : event.severity === "high"
                              ? "bg-destructive"
                              : "bg-orange-500"
                        }`}
                      />
                      <div>
                        <div className="font-medium">{event.type.replace(/_/g, " ")}</div>
                        <div className="text-sm text-muted-foreground">{event.description}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {event.timestamp} • {event.user} • {event.ipAddress}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          event.status === "blocked"
                            ? "destructive"
                            : event.status === "monitoring"
                              ? "secondary"
                              : "outline"
                        }
                      >
                        {event.status}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
