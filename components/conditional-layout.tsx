"use client"
import { usePathname } from 'next/navigation'
import { DashboardHeader } from '@/components/dashboard-header'
import { Sidebar } from '@/components/sidebar'

interface ConditionalLayoutProps {
  children: React.ReactNode
}

export function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname()
  
  // Check if we're on the landing page
  const isLandingPage = pathname === '/'
  
  // Check if we're in customer portal (different layout)
  const isCustomerPortal = pathname.startsWith('/customers')
  
  // For landing page, render without sidebar and header
  if (isLandingPage) {
    return <>{children}</>
  }
  
  // For customer portal, render with minimal layout
  if (isCustomerPortal) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900">Shop Portal</h1>
              </div>
              <div className="flex items-center space-x-4">
                <button className="text-gray-500 hover:text-gray-700">
                  Cart (0)
                </button>
                <button className="text-gray-500 hover:text-gray-700">
                  Profile
                </button>
              </div>
            </div>
          </div>
        </div>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </div>
    )
  }
  
  // For all other routes (superAdmin, tenants, staff), render with full dashboard layout
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1">
        <DashboardHeader />
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
