"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CommonTable, type Column } from "@/components/ui/common-table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Search,
  Plus,
  MoreHorizontal,
  Eye,
  Pause,
  Play,
  Trash2,
  UserCheck,
  Building2,
  Users,
  ShoppingCart,
} from "lucide-react";
import { CreateTenantDialog } from "@/components/create-tenant-dialog";
import { TenantDetailDialog } from "@/components/tenant-detail-dialog";

// Mock tenant data
const tenants = [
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
  const [selectedTenant, setSelectedTenant] = useState<
    (typeof tenants)[0] | null
  >(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [selectedTenants, setSelectedTenants] = useState<typeof tenants>([]);
  const itemsPerPage = 5;
  
  const handleSelectionChange = (selected: typeof tenants) => {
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
            Active
          </Badge>
        );
      case "suspended":
        return <Badge variant="destructive">Suspended</Badge>;
      case "churned":
        return <Badge variant="secondary">Churned</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case "Enterprise":
        return <Badge>Enterprise</Badge>;
      case "Pro":
        return (
          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
            Pro
          </Badge>
        );
      case "Starter":
        return <Badge variant="secondary">Starter</Badge>;
      default:
        return <Badge variant="outline">{plan}</Badge>;
    }
  };

  const handleViewTenant = (tenant: (typeof tenants)[0]) => {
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
                // Here you would handle batch delete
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
        columns={[
          {
            header: "Tenant",
            accessor: (tenant) => (
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarFallback>
                    {tenant.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-foreground">
                    {tenant.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {tenant.domain}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {tenant.id}
                  </div>
                </div>
              </div>
            ),
          },
          {
            header: "Plan",
            accessor: (tenant) => getPlanBadge(tenant.plan),
          },
          {
            header: "Status",
            accessor: (tenant) => getStatusBadge(tenant.status),
          },
          {
            header: "Usage",
            accessor: (tenant) => (
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Building2 className="w-3 h-3 text-muted-foreground" />
                  <span>{tenant.shops}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-3 h-3 text-muted-foreground" />
                  <span>{tenant.staff}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <ShoppingCart className="w-3 h-3 text-muted-foreground" />
                  <span>{tenant.customers.toLocaleString()}</span>
                </div>
              </div>
            ),
          },
          {
            header: "Region",
            accessor: "region",
            className: "text-muted-foreground",
          },
          {
            header: "Onboarded",
            accessor: "onboardingDate",
            className: "text-muted-foreground",
          },
          {
            header: "Actions",
            accessor: (tenant) => (
              <div className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => handleViewTenant(tenant)}>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <UserCheck className="mr-2 h-4 w-4" />
                      Impersonate
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {tenant.status === "active" ? (
                      <DropdownMenuItem className="text-yellow-600">
                        <Pause className="mr-2 h-4 w-4" />
                        Suspend
                      </DropdownMenuItem>
                    ) : (
                      <DropdownMenuItem className="text-green-600">
                        <Play className="mr-2 h-4 w-4" />
                        Resume
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ),
            className: "text-right",
          },
        ]}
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
