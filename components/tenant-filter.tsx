"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"

interface TenantFilterProps {
  selectedTenant: string
  onTenantChange: (tenant: string) => void
}

export function TenantFilter({ selectedTenant, onTenantChange }: TenantFilterProps) {
  const tenants = [
    { id: "all", name: "All Tenants" },
    { id: "acme-corp", name: "Acme Corporation" },
    { id: "tech-solutions", name: "Tech Solutions Ltd" },
    { id: "retail-plus", name: "Retail Plus Inc" },
    { id: "global-trade", name: "Global Trade Co" },
    { id: "startup-hub", name: "Startup Hub" },
  ]

  return (
    <Card className="p-4">
      <div className="flex items-center gap-4">
        <h3 className="text-sm font-medium text-muted-foreground">Filter by Tenant:</h3>
        <Select value={selectedTenant} onValueChange={onTenantChange}>
          <SelectTrigger className="w-64">
            <SelectValue placeholder="Select tenant" />
          </SelectTrigger>
          <SelectContent>
            {tenants.map((tenant) => (
              <SelectItem key={tenant.id} value={tenant.id}>
                {tenant.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </Card>
  )
}
