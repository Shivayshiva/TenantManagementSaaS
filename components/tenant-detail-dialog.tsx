"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Building2,
  Users,
  ShoppingCart,
  FileText,
  Calendar,
  Globe,
  Database,
  UserCheck,
  Pause,
  Play,
  Trash2,
} from "lucide-react"

interface TenantDetailDialogProps {
  tenant: {
    id: string
    name: string
    domain: string
    plan: string
    status: string
    industry: string
    region: string
    onboardingDate: string
    shops: number
    staff: number
    customers: number
    invoices: number
    isolationMode: string
    assignedAdmin: string
  } | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TenantDetailDialog({ tenant, open, onOpenChange }: TenantDetailDialogProps) {
  if (!tenant) return null

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
      case "suspended":
        return <Badge variant="destructive">Suspended</Badge>
      case "churned":
        return <Badge variant="secondary">Churned</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case "Enterprise":
        return <Badge>Enterprise</Badge>
      case "Pro":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Pro</Badge>
      case "Starter":
        return <Badge variant="secondary">Starter</Badge>
      default:
        return <Badge variant="outline">{plan}</Badge>
    }
  }

  const getIsolationBadge = (mode: string) => {
    switch (mode) {
      case "db-per-tenant":
        return <Badge>Database per Tenant</Badge>
      case "schema-per-tenant":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Schema per Tenant</Badge>
      case "shared-db":
        return <Badge variant="secondary">Shared Database</Badge>
      default:
        return <Badge variant="outline">{mode}</Badge>
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{tenant.name}</span>
            <div className="flex items-center space-x-2">
              {getStatusBadge(tenant.status)}
              {getPlanBadge(tenant.plan)}
            </div>
          </DialogTitle>
          <DialogDescription>
            Tenant ID: {tenant.id} • Domain: {tenant.domain}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Building2 className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Industry:</span>
                  <span className="text-sm text-muted-foreground">{tenant.industry}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Region:</span>
                  <span className="text-sm text-muted-foreground">{tenant.region}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Onboarded:</span>
                  <span className="text-sm text-muted-foreground">{tenant.onboardingDate}</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Database className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Isolation:</span>
                  {getIsolationBadge(tenant.isolationMode)}
                </div>
                <div className="flex items-center space-x-2">
                  <UserCheck className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm font-medium">Assigned Admin:</span>
                  <span className="text-sm text-muted-foreground">{tenant.assignedAdmin}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Usage Statistics */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Usage Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <Building2 className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold text-foreground">{tenant.shops}</div>
                  <div className="text-sm text-muted-foreground">Shops</div>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <Users className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold text-foreground">{tenant.staff}</div>
                  <div className="text-sm text-muted-foreground">Staff Members</div>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold text-foreground">{tenant.customers.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Customers</div>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <FileText className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold text-foreground">{tenant.invoices}</div>
                  <div className="text-sm text-muted-foreground">Invoices</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="flex items-center space-x-2 bg-transparent">
                  <UserCheck className="w-4 h-4" />
                  <span>Impersonate Tenant</span>
                </Button>

                {tenant.status === "active" ? (
                  <Button
                    variant="outline"
                    className="flex items-center space-x-2 text-yellow-600 hover:text-yellow-700 bg-transparent"
                  >
                    <Pause className="w-4 h-4" />
                    <span>Suspend Tenant</span>
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    className="flex items-center space-x-2 text-green-600 hover:text-green-700 bg-transparent"
                  >
                    <Play className="w-4 h-4" />
                    <span>Resume Tenant</span>
                  </Button>
                )}

                <Button
                  variant="outline"
                  className="flex items-center space-x-2 text-destructive hover:text-destructive bg-transparent"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete Tenant</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
