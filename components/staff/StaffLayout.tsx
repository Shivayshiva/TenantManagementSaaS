"use client"

import { ReactNode, useMemo, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
	LayoutGrid,
	ShoppingCart,
	Truck,
	Package,
	Users,
	Calendar,
	BarChart3,
	MessageSquare,
	Megaphone,
	Settings,
	UserCircle2,
	Menu,
	Search,
	SunMoon
} from "lucide-react"

type StaffLayoutProps = {
	children: ReactNode
	role?: string
}

type NavItem = {
	id: string
	label: string
	icon: any
	href: string
	roles?: string[]
}

const allNavItems: NavItem[] = [
	{ id: "dashboard", label: "Dashboard", icon: LayoutGrid, href: "/staff" },
	{ id: "pos", label: "POS / Billing", icon: ShoppingCart, href: "/staff/pos" },
	{ id: "orders", label: "Orders", icon: Truck, href: "/staff/orders" },
	{ id: "inventory", label: "Inventory", icon: Package, href: "/staff/inventory" },
	{ id: "customers", label: "Customers", icon: Users, href: "/staff/customers" },
	{ id: "tasks", label: "Tasks / Calendar", icon: Calendar, href: "/staff/tasks" },
	{ id: "reports", label: "Reports", icon: BarChart3, href: "/staff/reports" },
	{ id: "messages", label: "Messages", icon: MessageSquare, href: "/staff/messages" },
	{ id: "announcements", label: "Announcements", icon: Megaphone, href: "/staff/messages" },
	{ id: "profile", label: "Profile", icon: UserCircle2, href: "/staff/profile" },
	{ id: "settings", label: "Settings", icon: Settings, href: "/staff/settings" },
]

export default function StaffLayout({ children, role }: StaffLayoutProps) {
	const [sidebarOpen, setSidebarOpen] = useState(true)
	const pathname = usePathname()

	const navigationItems = useMemo(() => {
		if (!role) return allNavItems
		return allNavItems.filter((item) => !item.roles || item.roles.includes(role))
	}, [role])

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
								<LayoutGrid className="h-4 w-4 text-primary-foreground" />
							</div>
							<div>
								<h1 className="font-semibold text-lg">Staff Console</h1>
								<p className="text-xs text-muted-foreground">Point of Sale</p>
							</div>
						</div>
					</div>

					<div className="flex items-center gap-4">
						<div className="hidden md:flex items-center gap-2">
							<Search className="h-4 w-4 text-muted-foreground" />
							<Input placeholder="Search products, customers, orders..." className="w-72" />
						</div>
						<Button variant="ghost" size="icon" className="relative" aria-label="Toggle theme">
							<SunMoon className="h-4 w-4" />
						</Button>
						<Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
							<svg width="0" height="0" />
							<Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs">5</Badge>
						</Button>
						<Avatar>
							<AvatarImage src="/staff-avatar.jpg" />
							<AvatarFallback>ST</AvatarFallback>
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
										<BarChart3 className="h-4 w-4 text-accent" />
										<span className="text-sm font-medium">Today</span>
									</div>
									<Progress value={42} className="mb-2" />
									<p className="text-xs text-muted-foreground">42% of tasks completed</p>
									<Button size="sm" className="w-full mt-2">
										New Bill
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


