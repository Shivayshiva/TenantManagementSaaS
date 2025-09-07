import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Inventory</h1>
          <p className="text-muted-foreground">View stock, update, and set reorder alerts</p>
        </div>
        <Button>Add Stock</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Stock Levels</CardTitle>
          <CardDescription>Low stock alerts and statuses</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No products found.</p>
        </CardContent>
      </Card>
    </div>
  )
}


