import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Package, Plus, Edit, Trash2 } from "lucide-react"

export default function TenantProductsPage() {
  const products = [
    { id: 1, name: "Wireless Headphones", price: "$99.99", stock: 45, category: "Electronics", status: "active" },
    { id: 2, name: "Smart Watch", price: "$199.99", stock: 12, category: "Electronics", status: "active" },
    { id: 3, name: "Bluetooth Speaker", price: "$79.99", stock: 0, category: "Electronics", status: "inactive" },
    { id: 4, name: "Phone Case", price: "$29.99", stock: 78, category: "Accessories", status: "active" }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Product Management</h1>
          <p className="text-gray-600">Manage your product catalog and inventory</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Input placeholder="Search products..." className="max-w-sm" />
            <Input placeholder="Filter by category..." className="max-w-sm" />
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{product.name}</CardTitle>
                <Badge variant={product.status === 'active' ? 'default' : 'secondary'}>
                  {product.status}
                </Badge>
              </div>
              <CardDescription>{product.category}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold">{product.price}</span>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Stock</p>
                    <p className={`font-medium ${product.stock === 0 ? 'text-red-600' : product.stock < 10 ? 'text-orange-600' : 'text-green-600'}`}>
                      {product.stock} units
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button size="sm" variant="outline">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Low Stock Alert */}
      <Card className="border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="text-orange-800">Low Stock Alert</CardTitle>
          <CardDescription className="text-orange-700">
            Some products are running low on stock
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {products.filter(p => p.stock < 10 && p.stock > 0).map((product) => (
              <div key={product.id} className="flex items-center justify-between p-2 bg-white rounded border">
                <span className="font-medium">{product.name}</span>
                <Badge variant="outline" className="text-orange-600 border-orange-600">
                  {product.stock} units left
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
