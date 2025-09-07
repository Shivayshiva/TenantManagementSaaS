import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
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
import { type Column } from "@/components/ui/common-table";

// Helper functions for badges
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

// Tenant type definition
type Tenant = {
  id: string;
  name: string;
  domain: string;
  plan: string;
  status: string;
  industry: string;
  region: string;
  onboardingDate: string;
  shops: number;
  staff: number;
  customers: number;
  invoices: number;
  isolationMode: string;
  assignedAdmin: string;
};

// Function to create tenant table columns
export const createTenantColumns = (
  handleViewTenant: (tenant: Tenant) => void
): Column<Tenant>[] => [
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
    header: "Splash",
    accessor: (tenant) => (
      <Button 
        variant="default" 
        size="sm"
        onClick={(e) => {
          e.stopPropagation();
          console.log('Splash button clicked for:', tenant.name);
        }}
      >
        Splash
      </Button>
    ),
    className: "text-center",
  },
  {
    header: "Actions",
    accessor: (tenant) => (
      <div className="text-right">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="h-8 w-8 p-0"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent 
            align="end" 
            className="z-[100]"
            onCloseAutoFocus={(e) => e.preventDefault()}
          >
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem 
              onClick={(e) => {
                e.stopPropagation();
                handleViewTenant(tenant);
              }}
            >
              <Eye className="mr-2 h-4 w-4" />
              View Details
            </DropdownMenuItem>
            <DropdownMenuItem 
              onClick={(e) => {
                e.stopPropagation();
                console.log('Impersonate clicked for:', tenant.name);
              }}
            >
              <UserCheck className="mr-2 h-4 w-4" />
              Impersonate
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {tenant.status === "active" ? (
              <DropdownMenuItem 
                className="text-yellow-600"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log('Suspend clicked for:', tenant.name);
                }}
              >
                <Pause className="mr-2 h-4 w-4" />
                Suspend
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem 
                className="text-green-600"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log('Resume clicked for:', tenant.name);
                }}
              >
                <Play className="mr-2 h-4 w-4" />
                Resume
              </DropdownMenuItem>
            )}
            <DropdownMenuItem 
              className="text-destructive"
              onClick={(e) => {
                e.stopPropagation();
                console.log('Delete clicked for:', tenant.name);
              }}
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
    className: "text-right",
  },
  
];

// Export the helper functions for use in other components
export { getStatusBadge, getPlanBadge };
export type { Tenant };
