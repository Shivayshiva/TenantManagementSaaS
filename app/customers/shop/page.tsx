"use client"
import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Search, SlidersHorizontal, Star } from "lucide-react"

export default function CustomerShopPage() {
  const [query, setQuery] = useState("")
  const categories = ["All", "Electronics", "Fashion", "Groceries", "Home"]
  const products = Array.from({ length: 8 }).map((_, i) => ({
    id: i + 1,
    name: `Product ${i + 1}`,
    price: `$${(10 + i * 5).toFixed(2)}`,
    rating: (3.5 + (i % 3) * 0.5).toFixed(1),
  }))

  return (
    <div className="space-y-4 max-w-md mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search products, brands..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9 h-10 rounded-full"
        />
      </div>

      <Tabs defaultValue="All">
        <TabsList className="w-full overflow-x-auto no-scrollbar justify-start">
          {categories.map((c) => (
            <TabsTrigger key={c} value={c} className="whitespace-nowrap">
              {c}
            </TabsTrigger>
          ))}
        </TabsList>
        {categories.map((c) => (
          <TabsContent key={c} value={c}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </div>
              <select className="text-sm border rounded-md px-2 py-1 bg-card">
                <option>Popular</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>In stock</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {products.map((p) => (
                <Card key={`${c}-${p.id}`} className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="aspect-square bg-muted" />
                    <div className="p-3">
                      <p className="text-sm font-medium line-clamp-1">{p.name}</p>
                      <div className="flex items-center gap-1 mb-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-[11px] text-muted-foreground">{p.rating}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold">{p.price}</span>
                        <Button size="sm" className="h-8 px-2 text-xs">Add</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}


