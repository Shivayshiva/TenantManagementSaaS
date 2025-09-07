import { Metadata } from 'next'
import StaffLayout from '@/components/staff/StaffLayout'

export const metadata: Metadata = {
	title: 'Staff Console',
	description: 'Modern staff UI for POS, orders, inventory and more',
}

export default function StaffRootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<StaffLayout>
			{children}
		</StaffLayout>
	)
}
