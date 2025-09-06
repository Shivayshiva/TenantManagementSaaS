"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { AlertTriangle, Shield, Eye, Lock } from "lucide-react"

const securityStats = [
  {
    title: "Failed Login Attempts",
    value: "1,247",
    change: "-15%",
    trend: "down",
    icon: AlertTriangle,
    description: "Last 24 hours",
  },
  {
    title: "Blocked IPs",
    value: "23",
    change: "+3",
    trend: "up",
    icon: Shield,
    description: "Auto-blocked today",
  },
  {
    title: "Security Incidents",
    value: "2",
    change: "-1",
    trend: "down",
    icon: Eye,
    description: "Under investigation",
  },
  {
    title: "2FA Adoption",
    value: "87.3%",
    change: "+2.1%",
    trend: "up",
    icon: Lock,
    description: "Platform-wide",
  },
]

const failedLoginData = [
  { hour: "00:00", attempts: 45 },
  { hour: "04:00", attempts: 23 },
  { hour: "08:00", attempts: 156 },
  { hour: "12:00", attempts: 234 },
  { hour: "16:00", attempts: 189 },
  { hour: "20:00", attempts: 167 },
]

const securityIncidents = [
  {
    id: "SEC-2024-001",
    type: "Brute Force",
    target: "admin@techcorp.com",
    ip: "192.168.1.100",
    attempts: 156,
    status: "blocked",
    timestamp: "2024-06-15 14:23:45",
    location: "Unknown",
  },
  {
    id: "SEC-2024-002",
    type: "Suspicious Login",
    target: "user@retailshop.com",
    ip: "10.0.0.45",
    attempts: 3,
    status: "monitoring",
    timestamp: "2024-06-15 12:15:32",
    location: "New York, US",
  },
  {
    id: "SEC-2024-003",
    type: "Multiple Failures",
    target: "admin@foodchain.com",
    ip: "172.16.0.23",
    attempts: 89,
    status: "blocked",
    timestamp: "2024-06-15 09:45:12",
    location: "London, UK",
  },
]

export function SecurityMonitoring() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "blocked":
        return <Badge variant="destructive">Blocked</Badge>
      case "monitoring":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Monitoring</Badge>
      case "resolved":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Resolved</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Brute Force":
        return <Badge variant="destructive">Brute Force</Badge>
      case "Suspicious Login":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Suspicious Login</Badge>
      case "Multiple Failures":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Multiple Failures</Badge>
      default:
        return <Badge variant="outline">{type}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Security Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {securityStats.map((stat, index) => (
          <Card key={index} className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Badge variant={stat.trend === "up" ? "default" : stat.trend === "down" ? "secondary" : "destructive"}>
                  {stat.change}
                </Badge>
                <span>{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Failed Login Attempts Chart */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Failed Login Attempts (24h)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={failedLoginData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="hour" className="text-muted-foreground" fontSize={12} />
                  <YAxis className="text-muted-foreground" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="attempts"
                    stroke="hsl(var(--destructive))"
                    strokeWidth={2}
                    name="Failed Attempts"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Security Score Breakdown */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Security Score Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Password Policies</span>
                <span className="text-sm font-medium text-foreground">95%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "95%" }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">2FA Adoption</span>
                <span className="text-sm font-medium text-foreground">87%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "87%" }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Session Security</span>
                <span className="text-sm font-medium text-foreground">92%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "92%" }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">API Security</span>
                <span className="text-sm font-medium text-foreground">98%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "98%" }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Data Encryption</span>
                <span className="text-sm font-medium text-foreground">100%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "100%" }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Security Incidents Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Recent Security Incidents</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Incident ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Target</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Attempts</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {securityIncidents.map((incident) => (
                <TableRow key={incident.id}>
                  <TableCell className="font-medium">{incident.id}</TableCell>
                  <TableCell>{getTypeBadge(incident.type)}</TableCell>
                  <TableCell className="font-mono text-sm">{incident.target}</TableCell>
                  <TableCell className="font-mono text-sm">{incident.ip}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{incident.attempts}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{incident.location}</TableCell>
                  <TableCell>{getStatusBadge(incident.status)}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{incident.timestamp}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
