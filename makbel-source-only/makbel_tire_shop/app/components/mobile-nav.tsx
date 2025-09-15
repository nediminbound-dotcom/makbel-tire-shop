
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Menu,
  Home,
  Users,
  Car,
  Archive,
  Package,
  MapPin,
  Settings,
  User
} from 'lucide-react'

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const { data: session } = useSession() || {}

  const navigation = [
    { name: 'Početna', href: '/', icon: Home },
    { name: 'Klijenti', href: '/klijenti', icon: Users },
    { name: 'Vozila', href: '/vozila', icon: Car },
    { name: 'Hotel za Gume', href: '/hotel-gume', icon: Archive },
    { name: 'Inventar', href: '/inventar', icon: Package },
    { name: 'Skladišta', href: '/skladista', icon: MapPin },
  ]

  if (!session) return null

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Otvori meni</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80">
          <SheetHeader>
            <SheetTitle>MAKBEL Navigacija</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <nav className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center space-x-3 px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>
            
            <div className="mt-6 pt-6 border-t">
              <div className="space-y-2">
                <Link
                  href="/profil"
                  className="flex items-center space-x-3 px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                  onClick={() => setOpen(false)}
                >
                  <User className="h-5 w-5" />
                  <span>Profil</span>
                </Link>
                
                {(session.user?.role === 'SUPER_ADMIN' || session.user?.role === 'OWNER_MANAGER') && (
                  <Link
                    href="/postavke"
                    className="flex items-center space-x-3 px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <Settings className="h-5 w-5" />
                    <span>Postavke</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
