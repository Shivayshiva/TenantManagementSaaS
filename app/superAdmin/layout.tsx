import { ConditionalLayout } from '@/components/conditional-layout'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Super Admin Dashboard',
  description: 'Super Admin dashboard for managing the entire platform',
}

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="super-admin-layout">
       <ConditionalLayout>
        {children}
       </ConditionalLayout>
    </div>
  )
}
