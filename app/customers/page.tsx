"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Search, ShoppingCart, Heart, Truck } from "lucide-react"
import Link from "next/link"

export default function CustomerHome() {
  const [searchQuery, setSearchQuery] = useState("")

  const featuredProducts = [
    { id: 1, name: "Wireless Headphones", price: "$99.99", rating: 4.5, image: "/placeholder.jpg", inStock: true },
    { id: 2, name: "Smart Watch", price: "$199.99", rating: 4.8, image: "/placeholder.jpg", inStock: true },
    { id: 3, name: "Bluetooth Speaker", price: "$79.99", rating: 4.2, image: "/placeholder.jpg", inStock: false },
  ]

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search products, brands..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9 h-10 rounded-full"
        />
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Link href="/customers/shop" className="block">
          <Card className="hover:bg-accent transition-colors">
            <CardContent className="p-3 text-center">
              <div className="h-8 w-8 rounded-full bg-primary/10 mx-auto mb-1 flex items-center justify-center">
                <span className="i-lucide-shopping-bag h-4 w-4 text-primary" />
              </div>
              <p className="text-xs">Start shopping</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/customers/orders" className="block">
          <Card className="hover:bg-accent transition-colors">
            <CardContent className="p-3 text-center">
              <div className="h-8 w-8 rounded-full bg-primary/10 mx-auto mb-1 flex items-center justify-center">
                <span className="i-lucide-truck h-4 w-4 text-primary" />
              </div>
              <p className="text-xs">Active orders</p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/customers/rewards" className="block">
          <Card className="hover:bg-accent transition-colors">
            <CardContent className="p-3 text-center">
              <div className="h-8 w-8 rounded-full bg-primary/10 mx-auto mb-1 flex items-center justify-center">
                <span className="i-lucide-gift h-4 w-4 text-primary" />
              </div>
              <p className="text-xs">Loyalty points</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Latest offers</CardTitle>
          <CardDescription>Exclusive deals just for you</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-accent p-3">
            <p className="text-sm font-medium">10% off on electronics</p>
            <p className="text-xs text-muted-foreground">Use code ELEC10</p>
          </div>
          <div className="rounded-lg bg-accent p-3">
            <p className="text-sm font-medium">Buy 1 get 1 free</p>
            <p className="text-xs text-muted-foreground">On select groceries</p>
          </div>
        </CardContent>
      </Card>

      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-semibold">Featured products</h2>
          <Link href="/customers/shop" className="text-xs text-primary">See all</Link>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-square bg-muted" />
                <div className="p-3">
                  <p className="text-sm font-medium line-clamp-1">{product.name}</p>
                  <div className="flex items-center gap-1 mb-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-[11px] text-muted-foreground">{product.rating}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">{product.price}</span>
                    <Button size="sm" className="h-8 px-2 text-xs">Add</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
