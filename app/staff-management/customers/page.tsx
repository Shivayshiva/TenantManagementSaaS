import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Customers</h1>
          <p className="text-muted-foreground">Search, add and view customer history</p>
        </div>
        <Button>Add Customer</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Search Customers</CardTitle>
          <CardDescription>Name, mobile, email</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Input placeholder="Type name, mobile or email" />
          <p className="text-sm text-muted-foreground">No customers found.</p>
        </CardContent>
      </Card>
    </div>
  )
}


