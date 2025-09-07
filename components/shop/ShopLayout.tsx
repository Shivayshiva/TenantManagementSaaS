"use client"

import { ReactNode, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { 
  Store,
  BarChart3,
  Building2,
  Users,
  UserCheck,
  ShieldCheck,
  Package,
  Receipt,
  CreditCard,
  Store as StoreIcon,
  ShoppingCart,
  Calculator,
  Truck,
  Megaphone,
  HeadphonesIcon,
  Shield,
  Menu,
  Search,
  Zap
} from "lucide-react"

type ShopLayoutProps = {
  children: ReactNode
}

const navigationItems = [
  { id: "overview", label: "Overview", icon: BarChart3, href: "/shop/overview" },
  { id: "shop-management", label: "Shop Management", icon: Building2, href: "/shop/management" },
  { id: "user-management", label: "User Management", icon: Users, href: "/shop/users" },
  { id: "staff-management", label: "Staff Management", icon: UserCheck, href: "/shop/staff" },
  { id: "roles-permissions", label: "Roles & Permissions", icon: ShieldCheck, href: "/shop/roles" },
  { id: "products", label: "Products", icon: Package, href: "/shop/products" },
  { id: "transactions", label: "Transactions", icon: Receipt, href: "/shop/transactions" },
  { id: "customer-management", label: "Customer Management", icon: Users, href: "/shop/customers" },
  { id: "billing", label: "Billing", icon: CreditCard, href: "/shop/billing" },
  { id: "shop-display", label: "Shop Display Products", icon: StoreIcon, href: "/shop/display" },
  { id: "shop-setup", label: "Shop Setup", icon: Store, href: "/shop/setup" },
  { id: "inventory", label: "Inventory", icon: Package, href: "/shop/inventory" },
  { id: "pos", label: "POS & Sales", icon: ShoppingCart, href: "/shop/pos" },
  { id: "accounting", label: "Accounting", icon: Calculator, href: "/shop/accounting" },
  { id: "orders", label: "Orders", icon: Truck, href: "/shop/orders" },
  { id: "analytics", label: "Analytics", icon: BarChart3, href: "/shop/analytics" },
  { id: "marketing", label: "Marketing", icon: Megaphone, href: "/shop/marketing" },
  { id: "payments", label: "Payments", icon: CreditCard, href: "/shop/payments" },
  { id: "support", label: "Support", icon: HeadphonesIcon, href: "/shop/support" },
  { id: "security", label: "Security", icon: Shield, href: "/shop/security" },
]

export default function ShopLayout({ children }: ShopLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Store className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-semibold text-lg">ShopMaster Pro</h1>
                <p className="text-xs text-muted-foreground">Electronics Store</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search products, orders..." className="w-64" />
            </div>
            <Button variant="ghost" size="icon" className="relative">
              {/* Notifications placeholder */}
              <svg width="0" height="0" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">3</Badge>
            </Button>
            <Avatar>
              <AvatarImage src="/shop-owner-avatar.jpg" />
              <AvatarFallback>RK</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside
          className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-40 w-64 bg-sidebar border-r transition-transform duration-300 ease-in-out md:relative md:translate-x-0 mt-16 md:mt-0`}
        >
          <div className="flex flex-col h-full pt-4">
            <nav className="flex-1 px-4 space-y-1">
              {navigationItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={item.href} href={item.href} className="block">
                    <Button
                      variant={isActive ? "secondary" : "ghost"}
                      className="w-full justify-start gap-3 h-10"
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Button>
                  </Link>
                )
              })}
            </nav>

            <div className="p-4 border-t">
              <Card className="bg-accent/10">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-accent" />
                    <span className="text-sm font-medium">Pro Plan</span>
                  </div>
                  <Progress value={75} className="mb-2" />
                  <p className="text-xs text-muted-foreground">75% of features used</p>
                  <Button size="sm" className="w-full mt-2">
                    Upgrade
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </aside>

        <main className="flex-1 p-6 md:ml-0">
          {children}
        </main>
      </div>
    </div>
  )
}


