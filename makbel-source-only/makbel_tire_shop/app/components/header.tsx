
'use client'

import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  User,
  LogOut,
  Settings,
  Home,
  Users,
  Car,
  Archive,
  Package,
  MapPin
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface HeaderProps {
  className?: string
}

export default function Header({ className }: HeaderProps) {
  const { data: session } = useSession() || {}

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/prijava' })
  }

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    const first = firstName?.charAt(0) || ''
    const last = lastName?.charAt(0) || ''
    return (first + last).toUpperCase() || 'U'
  }

  const navigation = [
    { name: 'Početna', href: '/', icon: Home },
    { name: 'Klijenti', href: '/klijenti', icon: Users },
    { name: 'Vozila', href: '/vozila', icon: Car },
    { name: 'Hotel za Gume', href: '/hotel-gume', icon: Archive },
    { name: 'Inventar', href: '/inventar', icon: Package },
    { name: 'Skladišta', href: '/skladista', icon: MapPin },
  ]

  return (
    <header className={cn(
      'sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md',
      className
    )}>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="relative h-8 w-32">
              <Image
                src="https://cdn.abacus.ai/images/56351c40-1365-4b48-9561-feff91dd6c08.png"
                alt="MAKBEL Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Navigation */}
          {session && (
            <nav className="hidden md:flex items-center space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>
          )}

          {/* User Menu */}
          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-blue-600 text-white text-xs">
                      {getInitials(session.user?.firstName, session.user?.lastName)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {session.user?.firstName} {session.user?.lastName}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {session.user?.email}
                    </p>
                    <p className="text-xs leading-none text-blue-600 font-medium">
                      {session.user?.role === 'SUPER_ADMIN' && 'Super Admin'}
                      {session.user?.role === 'OWNER_MANAGER' && 'Vlasnik/Menadžer'}
                      {session.user?.role === 'SHOP_STAFF' && 'Zaposleni'}
                      {session.user?.role === 'RECEPTION' && 'Recepcija'}
                      {session.user?.role === 'INVENTORY_MANAGER' && 'Menadžer Inventara'}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profil" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profil</span>
                  </Link>
                </DropdownMenuItem>
                {(session.user?.role === 'SUPER_ADMIN' || session.user?.role === 'OWNER_MANAGER') && (
                  <DropdownMenuItem asChild>
                    <Link href="/postavke" className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Postavke</span>
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Odjavi se</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center space-x-2">
              <Button asChild variant="ghost">
                <Link href="/prijava">Prijava</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
