"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ShopManagementIndexPage() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Shop Management</CardTitle>
            <CardDescription>
              This route is reserved for non-dashboard management sections previously inside `/shop`.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Move or rebuild sections like products, orders, users, billing, etc. under this route.
            </p>
            <div className="flex gap-3">
              <Button asChild>
                <Link href="/shop">Go to Dashboard</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


