
'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Header from '@/components/header'
import MobileNav from '@/components/mobile-nav'
import { SearchTireSets } from '@/components/tire-hotel/search-tire-sets'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Archive, Search, Plus } from 'lucide-react'

export default function TireHotelPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'loading') return
    if (!session) {
      router.push('/prijava')
    }
  }, [session, status, router])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Archive className="h-8 w-8 text-purple-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Hotel za Gume
              </h1>
              <p className="text-gray-600">
                Upravljanje skladištenjem sezonskih guma
              </p>
            </div>
          </div>
          <MobileNav />
        </div>

        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => window.location.href = '/hotel-gume/novi'}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-sm">
                  <Plus className="mr-2 h-4 w-4 text-green-600" />
                  Dodaj Novi Set
                </CardTitle>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => window.location.href = '/hotel-gume/preuzimanje'}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-sm">
                  <Archive className="mr-2 h-4 w-4 text-orange-600" />
                  Preuzmi Gume
                </CardTitle>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => window.location.href = '/hotel-gume/inventura'}>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center text-sm">
                  <Search className="mr-2 h-4 w-4 text-blue-600" />
                  Inventura
                </CardTitle>
              </CardHeader>
            </Card>
          </div>

          {/* Search Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="mr-2 h-5 w-5 text-blue-600" />
                Pretraži Setove Guma
              </CardTitle>
              <CardDescription>
                Pronađite setove guma po broju seta, imenu klijenta, registarskim tablicama ili marki vozila
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SearchTireSets />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
