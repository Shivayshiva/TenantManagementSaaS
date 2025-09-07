"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Percent, CreditCard, QrCode, Wallet } from "lucide-react"

export default function POSPage() {
  const [query, setQuery] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">POS / Billing</h1>
          <p className="text-muted-foreground">Scan, add to cart, apply discounts and checkout</p>
        </div>
        <Button>
          <ShoppingCart className="h-4 w-4 mr-2" /> New Bill
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Search Products</CardTitle>
            <CardDescription>Barcode scan or type to search</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Scan barcode or search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[1,2,3,4,5,6].map((i) => (
                <Button key={i} variant="outline" className="justify-between">
                  Demo Product {i}
                  <Badge variant="secondary">$9.{i}{i}</Badge>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cart</CardTitle>
            <CardDescription>Items to bill</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <span>$0.00</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span>Discounts</span>
              <span>-$0.00</span>
            </div>
            <Separator />
            <div className="flex items-center justify-between font-medium">
              <span>Total</span>
              <span>$0.00</span>
            </div>
            <Tabs defaultValue="upi" className="w-full mt-2">
              <TabsList className="grid grid-cols-3">
                <TabsTrigger value="upi"><QrCode className="h-4 w-4 mr-1" /> UPI</TabsTrigger>
                <TabsTrigger value="card"><CreditCard className="h-4 w-4 mr-1" /> Card</TabsTrigger>
                <TabsTrigger value="wallet"><Wallet className="h-4 w-4 mr-1" /> Wallet</TabsTrigger>
              </TabsList>
              <TabsContent value="upi" className="space-y-2">
                <Button className="w-full">Collect via UPI</Button>
              </TabsContent>
              <TabsContent value="card" className="space-y-2">
                <Button className="w-full">Charge Card</Button>
              </TabsContent>
              <TabsContent value="wallet" className="space-y-2">
                <Button className="w-full">Pay with Wallet</Button>
              </TabsContent>
            </Tabs>
            <Button variant="outline" className="w-full"><Percent className="h-4 w-4 mr-2" /> Apply Discount/Coupon</Button>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="secondary">Hold Order</Button>
              <Button>Print / Email</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


