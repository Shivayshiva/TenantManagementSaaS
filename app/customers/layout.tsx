import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Customer Portal',
  description: 'Shop products, manage orders, and track your purchases',
}

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground text-sm font-bold">SM</span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Hi Prashant 👋</p>
              <h1 className="font-semibold text-base leading-tight">Welcome back</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href="/customers/cart" className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border">
              <span className="i-lucide-shopping-cart h-4 w-4" />
              <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-medium text-primary-foreground">2</span>
            </a>
            <a href="/customers/profile" className="inline-flex h-9 w-9 items-center justify-center rounded-md border">
              <span className="i-lucide-user h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 pb-16 px-4 pt-4">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="grid grid-cols-5 max-w-md mx-auto text-xs">
          <a href="/customers" className="flex flex-col items-center justify-center py-2">
            <span className="i-lucide-home h-5 w-5" />
            <span>Home</span>
          </a>
          <a href="/customers/shop" className="flex flex-col items-center justify-center py-2">
            <span className="i-lucide-store h-5 w-5" />
            <span>Shop</span>
          </a>
          <a href="/customers/cart" className="flex flex-col items-center justify-center py-2">
            <span className="i-lucide-shopping-bag h-5 w-5" />
            <span>Cart</span>
          </a>
          <a href="/customers/orders" className="flex flex-col items-center justify-center py-2">
            <span className="i-lucide-truck h-5 w-5" />
            <span>Orders</span>
          </a>
          <a href="/customers/profile" className="flex flex-col items-center justify-center py-2">
            <span className="i-lucide-user h-5 w-5" />
            <span>Profile</span>
          </a>
        </div>
      </nav>
    </div>
  )
}
