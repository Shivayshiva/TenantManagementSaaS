"use client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LandingPage() {
  const router = useRouter()

  const userTypes = [
    {
      title: "Super Admin",
      description: "Manage the entire platform, tenants, and system settings",
      route: "/superAdmin",
      color: "bg-red-500 hover:bg-red-600"
    },
    {
      title: "Tenant",
      description: "Manage your shop, products, orders, and staff",
      route: "/shop-management",
      color: "bg-blue-500 hover:bg-blue-600"
    },
    {
      title: "Staff",
      description: "Handle daily operations, orders, and customer service",
      route: "/staff-management",
      color: "bg-green-500 hover:bg-green-600"
    },
    {
      title: "Customer",
      description: "Browse products, place orders, and manage your account",
      route: "/customers",
      color: "bg-purple-500 hover:bg-purple-600"
    }
  ]

  return (
    <div className="min-h-screen bg-animated-gradient transition-colors duration-700 ease-in-out flex items-center justify-center p-4">
      <div className="max-w-6xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Shop Management SaaS
          </h1>
          <p className="text-xl text-gray-600">
            Choose your role to access the appropriate dashboard
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {userTypes.map((userType) => (
            <Card key={userType.title} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">{userType.title}</CardTitle>
                <CardDescription>{userType.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className={`w-full text-white ${userType.color}`}
                  onClick={() => router.push(userType.route)}
                >
                  Go To
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
