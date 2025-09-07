import { Metadata } from 'next'
import ShopLayout from '@/components/shop/ShopLayout'

export const metadata: Metadata = {
  title: 'Tenant Dashboard',
  description: 'Manage your shop operations, products, and customers',
}

export default function TenantLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ShopLayout>
      {children}
    </ShopLayout>
  )
}
