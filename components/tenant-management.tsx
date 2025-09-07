"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CommonTable } from "@/components/ui/common-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Pause,
  Play,
  Trash2,
} from "lucide-react";
import { CreateTenantDialog } from "@/components/create-tenant-dialog";
import { TenantDetailDialog } from "@/components/tenant-detail-dialog";
import { createTenantColumns, type Tenant } from "@/components/AllTableColumn";

// Mock tenant data
const tenants: Tenant[] = [
  {
    id: "TNT-001",
    name: "TechCorp Ltd",
    domain: "techcorp.shopsaas.com",
    plan: "Enterprise",
    status: "active",
    industry: "Technology",
    region: "North America",
    onboardingDate: "2024-01-15",
    shops: 12,
    staff: 45,
    customers: 2847,
    invoices: 156,
    isolationMode: "schema-per-tenant",
    assignedAdmin: "John Smith",
  },
  {
    id: "TNT-002",
    name: "RetailShop Inc",
    domain: "retailshop.shopsaas.com",
    plan: "Pro",
    status: "active",
    industry: "Retail",
    region: "Europe",
    onboardingDate: "2024-02-03",
    shops: 5,
    staff: 18,
    customers: 1234,
    invoices: 89,
    isolationMode: "shared-db",
    assignedAdmin: "Sarah Johnson",
  },
  {
    id: "TNT-003",
    name: "FoodChain Co",
    domain: "foodchain.shopsaas.com",
    plan: "Starter",
    status: "suspended",
    industry: "Food & Beverage",
    region: "Asia Pacific",
    onboardingDate: "2024-03-12",
    shops: 3,
    staff: 8,
    customers: 567,
    invoices: 34,
    isolationMode: "shared-db",
    assignedAdmin: "Mike Chen",
  },
  {
    id: "TNT-004",
    name: "BookStore Ltd",
    domain: "bookstore.shopsaas.com",
    plan: "Pro",
    status: "active",
    industry: "Education",
    region: "North America",
    onboardingDate: "2024-01-28",
    shops: 7,
    staff: 23,
    customers: 1876,
    invoices: 112,
    isolationMode: "db-per-tenant",
    assignedAdmin: "Emily Davis",
  },
];

export function TenantManagement() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [selectedTenants, setSelectedTenants] = useState<Tenant[]>([]);
  const itemsPerPage = 5;
  
  const handleSelectionChange = (selected: Tenant[]) => {
    setSelectedTenants(selected);
  };

  const filteredTenants = tenants.filter((tenant) => {
    return Object.entries(filters).every(([key, value]) => {
      if (!value) return true;
      switch (key) {
        case "search":
          return (
            tenant.name.toLowerCase().includes(value.toLowerCase()) ||
            tenant.domain.toLowerCase().includes(value.toLowerCase()) ||
            tenant.id.toLowerCase().includes(value.toLowerCase())
          );
        case "status":
          return value === "all" || tenant.status === value;
        case "plan":
          return value === "all" || tenant.plan === value;
        default:
          return true;
      }
    });
  });

  const paginatedTenants = filteredTenants.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleViewTenant = (tenant: Tenant) => {
    setSelectedTenant(tenant);
    setDetailDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Tenant Management
          </h1>
          <p className="text-muted-foreground">
            Manage and monitor all tenants across your platform
          </p>
        </div>
        <Button
          onClick={() => setCreateDialogOpen(true)}
          className="bg-primary hover:bg-primary/90"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Tenant
        </Button>
      </div>

      {selectedTenants.length > 0 && (
        <div className="bg-primary/5 p-4 rounded-lg flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{selectedTenants.length} tenants selected</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const allActive = selectedTenants.every(tenant => tenant.status === 'active');
                // Here you would handle batch status change
                console.log(allActive ? 'Suspend selected' : 'Activate selected');
              }}
            >
              {selectedTenants.every(tenant => tenant.status === 'active') ? (
                <>
                  <Pause className="h-4 w-4 mr-2" />
                  Suspend Selected
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Activate Selected
                </>
              )}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-destructive hover:text-destructive"
              onClick={() => {
                console.log('Delete selected');
              }}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Selected
            </Button>
          </div>
        </div>
      )}

      <CommonTable
        title="Tenants Overview"
        data={paginatedTenants}
        selectable={true}
        selectedRows={selectedTenants}
        onSelectionChange={handleSelectionChange}
        getRowId={(tenant) => tenant.id}
        filterFields={[
          {
            name: "search",
            label: "Search",
            type: "text",
          },
          {
            name: "status",
            label: "Status",
            type: "select",
            options: [
              { label: "All Status", value: "all" },
              { label: "Active", value: "active" },
              { label: "Suspended", value: "suspended" },
              { label: "Churned", value: "churned" },
            ],
          },
          {
            name: "plan",
            label: "Plan",
            type: "select",
            options: [
              { label: "All Plans", value: "all" },
              { label: "Enterprise", value: "Enterprise" },
              { label: "Pro", value: "Pro" },
              { label: "Starter", value: "Starter" },
            ],
          },
        ]}
        onFiltersChange={setFilters}
        pagination={{
          currentPage,
          totalPages: Math.ceil(filteredTenants.length / itemsPerPage),
          onPageChange: setCurrentPage,
          totalItems: filteredTenants.length,
          itemsPerPage,
        }}
        columns={createTenantColumns(handleViewTenant)}
      />  
      <CreateTenantDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
      />
      <TenantDetailDialog
        tenant={selectedTenant}
        open={detailDialogOpen}
        onOpenChange={setDetailDialogOpen}
      />
    </div>
  );
}
