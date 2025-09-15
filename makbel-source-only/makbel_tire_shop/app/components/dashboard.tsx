
'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Users, 
  Car, 
  Archive, 
  Package, 
  AlertTriangle, 
  MapPin,
  TrendingUp,
  Calendar
} from 'lucide-react'
import { DashboardStats } from '@/lib/types'

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch('/api/dashboard/stats')
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error('Error fetching dashboard stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const dashboardCards = [
    {
      title: 'Ukupno Klijenata',
      value: stats?.totalClients || 0,
      description: 'Registrovani klijenti',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Ukupno Vozila',
      value: stats?.totalVehicles || 0,
      description: 'Vozila u sistemu',
      icon: Car,
      color: 'bg-green-500'
    },
    {
      title: 'Setovi Guma',
      value: stats?.totalTireSets || 0,
      description: `${stats?.storedTireSets || 0} skladišteno`,
      icon: Archive,
      color: 'bg-purple-500'
    },
    {
      title: 'Inventar Stavki',
      value: stats?.totalInventoryItems || 0,
      description: `${stats?.lowStockItems || 0} nisko stanje`,
      icon: Package,
      color: 'bg-orange-500'
    },
    {
      title: 'Skladišta',
      value: stats?.storageLocations || 0,
      description: 'Aktivna skladišta',
      icon: MapPin,
      color: 'bg-indigo-500'
    }
  ]

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {[...Array(5)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </CardTitle>
              <div className="h-4 w-4 bg-gray-200 rounded"></div>
            </CardHeader>
            <CardContent>
              <div className="h-8 bg-gray-200 rounded w-16 mb-1"></div>
              <div className="h-3 bg-gray-200 rounded w-20"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-2">
          Dobrodošli u MAKBEL sistem za upravljanje gumama
        </h2>
        <p className="text-blue-100">
          Upravljajte klijentima, vozilima, skladištem guma i inventarom na jednom mestu.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {dashboardCards.map((card, index) => {
          const Icon = card.icon
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {card.title}
                </CardTitle>
                <div className={`p-2 rounded-full ${card.color}`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold count-up">
                  {card.value.toLocaleString('sr-RS')}
                </div>
                <p className="text-xs text-muted-foreground">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-md transition-shadow cursor-pointer" 
              onClick={() => window.location.href = '/klijenti/novi'}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Users className="mr-2 h-5 w-5 text-blue-600" />
              Dodaj Novog Klijenta
            </CardTitle>
            <CardDescription>
              Registruj novog klijenta i dodeli mu vozilo
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => window.location.href = '/hotel-gume'}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Archive className="mr-2 h-5 w-5 text-purple-600" />
              Hotel za Gume
            </CardTitle>
            <CardDescription>
              Upravljaj skladištenjem guma i pretraži setove
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => window.location.href = '/inventar/novi'}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Package className="mr-2 h-5 w-5 text-orange-600" />
              Upravljaj Inventarom
            </CardTitle>
            <CardDescription>
              Dodaj nove gume u inventar i kontroliši stanje
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      {/* Recent Activity Placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="mr-2 h-5 w-5 text-green-600" />
            Nedavne Aktivnosti
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Calendar className="mx-auto h-12 w-12 mb-4 opacity-50" />
            <p>Ovde će biti prikazane nedavne aktivnosti sistema</p>
            <p className="text-sm mt-2">Funkcionalnost će biti dodana u budućim ažuriranjima</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
