"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Download, FileText, Calendar, Clock } from "lucide-react"

const reportTemplates = [
  {
    name: "Monthly Growth Report",
    description: "Comprehensive tenant growth and churn analysis",
    format: "PDF",
    lastGenerated: "2024-06-01",
    size: "2.4 MB",
  },
  {
    name: "Revenue Analytics",
    description: "Detailed revenue breakdown by plan and region",
    format: "Excel",
    lastGenerated: "2024-06-01",
    size: "1.8 MB",
  },
  {
    name: "Security Audit Report",
    description: "Security incidents and compliance metrics",
    format: "PDF",
    lastGenerated: "2024-05-28",
    size: "3.1 MB",
  },
  {
    name: "Tenant Usage Summary",
    description: "Platform usage statistics and trends",
    format: "CSV",
    lastGenerated: "2024-06-01",
    size: "856 KB",
  },
]

const scheduledReports = [
  {
    name: "Weekly Executive Summary",
    schedule: "Every Monday at 9:00 AM",
    recipients: "executives@company.com",
    status: "active",
    nextRun: "2024-06-17 09:00",
  },
  {
    name: "Monthly Financial Report",
    schedule: "1st of every month at 8:00 AM",
    recipients: "finance@company.com",
    status: "active",
    nextRun: "2024-07-01 08:00",
  },
  {
    name: "Security Incident Report",
    schedule: "Daily at 6:00 PM",
    recipients: "security@company.com",
    status: "paused",
    nextRun: "Paused",
  },
]

export function ReportExports() {
  return (
    <div className="space-y-6">
      {/* Custom Report Generator */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Generate Custom Report</CardTitle>
          <p className="text-sm text-muted-foreground">Create a custom report with specific metrics and date ranges</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-foreground">Report Type</Label>
                <Select>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="growth">Growth & Churn Analysis</SelectItem>
                    <SelectItem value="revenue">Revenue Analytics</SelectItem>
                    <SelectItem value="usage">Usage Statistics</SelectItem>
                    <SelectItem value="security">Security Report</SelectItem>
                    <SelectItem value="custom">Custom Report</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium text-foreground">Date Range</Label>
                <Select>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select date range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7d">Last 7 days</SelectItem>
                    <SelectItem value="30d">Last 30 days</SelectItem>
                    <SelectItem value="90d">Last 90 days</SelectItem>
                    <SelectItem value="1y">Last year</SelectItem>
                    <SelectItem value="custom">Custom range</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium text-foreground">Export Format</Label>
                <Select>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Report</SelectItem>
                    <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                    <SelectItem value="csv">CSV Data</SelectItem>
                    <SelectItem value="json">JSON Data</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-foreground">Include Metrics</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="tenants" defaultChecked />
                    <Label htmlFor="tenants" className="text-sm">
                      Tenant Growth & Churn
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="revenue" defaultChecked />
                    <Label htmlFor="revenue" className="text-sm">
                      Revenue Analytics
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="usage" defaultChecked />
                    <Label htmlFor="usage" className="text-sm">
                      Usage Statistics
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="geographic" />
                    <Label htmlFor="geographic" className="text-sm">
                      Geographic Distribution
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="security" />
                    <Label htmlFor="security" className="text-sm">
                      Security Metrics
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Report will be generated and downloaded automatically</div>
            <Button className="bg-primary hover:bg-primary/90">
              <Download className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Report Templates */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Report Templates</CardTitle>
            <p className="text-sm text-muted-foreground">Pre-configured reports ready to download</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {reportTemplates.map((template, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-start space-x-3">
                  <FileText className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-medium text-foreground">{template.name}</div>
                    <div className="text-sm text-muted-foreground">{template.description}</div>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span>Format: {template.format}</span>
                      <span>Size: {template.size}</span>
                      <span>Last: {template.lastGenerated}</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Scheduled Reports */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Scheduled Reports</CardTitle>
            <p className="text-sm text-muted-foreground">Automated report delivery</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {scheduledReports.map((report, index) => (
              <div key={index} className="p-4 border border-border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-medium text-foreground">{report.name}</div>
                  <Badge variant={report.status === "active" ? "default" : "secondary"}>{report.status}</Badge>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{report.schedule}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>Next run: {report.nextRun}</span>
                  </div>
                  <div>Recipients: {report.recipients}</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
