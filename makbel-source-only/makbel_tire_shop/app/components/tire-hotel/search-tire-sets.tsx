
'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface TireSet {
  id: string
  setNumber: string
  width: number
  aspectRatio: number
  diameter: number
  season: string
  brand: string
  model: string | null
  quantity: number
  condition: string
  stored: boolean
  shelfLocation: string | null
  vehicle: {
    make: string
    model: string
    licensePlate: string | null
    client: {
      firstName: string
      lastName: string
      phone: string | null
    }
  }
  storageLocation: {
    name: string
  } | null
}

export function SearchTireSets() {
  const [searchQuery, setSearchQuery] = useState('')
  const [results, setResults] = useState<TireSet[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setIsLoading(true)
    try {
      const response = await fetch(`/api/tire-sets/search?q=${encodeURIComponent(searchQuery)}`)
      if (response.ok) {
        const data = await response.json()
        setResults(data)
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const getSeasonBadge = (season: string) => {
    const colors = {
      SUMMER: 'bg-yellow-500',
      WINTER: 'bg-blue-500',
      ALL_SEASON: 'bg-green-500'
    }
    const labels = {
      SUMMER: 'Letnje',
      WINTER: 'Zimske',
      ALL_SEASON: 'Celogodišnje'
    }
    return (
      <Badge className={`${colors[season as keyof typeof colors]} text-white`}>
        {labels[season as keyof typeof labels]}
      </Badge>
    )
  }

  const getConditionBadge = (condition: string) => {
    const colors = {
      EXCELLENT: 'bg-green-500',
      GOOD: 'bg-blue-500',
      FAIR: 'bg-yellow-500',
      POOR: 'bg-orange-500',
      UNUSABLE: 'bg-red-500'
    }
    const labels = {
      EXCELLENT: 'Odličo',
      GOOD: 'Dobro',
      FAIR: 'Solidno',
      POOR: 'Loše',
      UNUSABLE: 'Neupotrebljivo'
    }
    return (
      <Badge className={`${colors[condition as keyof typeof colors]} text-white`}>
        {labels[condition as keyof typeof labels]}
      </Badge>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="Pretraži po broju seta, imenu klijenta, tablicama, marki vozila..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1"
        />
        <Button onClick={handleSearch} disabled={isLoading}>
          <Search className="w-4 h-4 mr-2" />
          {isLoading ? 'Pretraga...' : 'Pretraži'}
        </Button>
      </div>

      <div className="space-y-3">
        {results.map((tireSet) => (
          <Card key={tireSet.id} className="p-4">
            <CardContent className="p-0">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="text-lg font-bold text-blue-600">
                    {tireSet.setNumber}
                  </Badge>
                  {tireSet.stored && (
                    <Badge className="bg-green-500 text-white">
                      Uskladišteno
                    </Badge>
                  )}
                  {!tireSet.stored && (
                    <Badge variant="outline">
                      Na vozilu
                    </Badge>
                  )}
                </div>
                <div className="flex gap-2">
                  {getSeasonBadge(tireSet.season)}
                  {getConditionBadge(tireSet.condition)}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Klijent</h4>
                  <p className="text-sm">
                    {tireSet.vehicle.client.firstName} {tireSet.vehicle.client.lastName}
                  </p>
                  {tireSet.vehicle.client.phone && (
                    <p className="text-sm text-gray-600">{tireSet.vehicle.client.phone}</p>
                  )}
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Vozilo</h4>
                  <p className="text-sm">
                    {tireSet.vehicle.make} {tireSet.vehicle.model}
                  </p>
                  {tireSet.vehicle.licensePlate && (
                    <p className="text-sm text-gray-600">{tireSet.vehicle.licensePlate}</p>
                  )}
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-1">Gume</h4>
                  <p className="text-sm">
                    {tireSet.width}/{tireSet.aspectRatio}R{tireSet.diameter}
                  </p>
                  <p className="text-sm text-gray-600">
                    {tireSet.brand} {tireSet.model && `- ${tireSet.model}`}
                  </p>
                  <p className="text-sm text-gray-600">
                    Količina: {tireSet.quantity}
                  </p>
                </div>
              </div>

              {(tireSet.stored && tireSet.storageLocation) && (
                <div className="mt-3 pt-3 border-t">
                  <div className="flex justify-between text-sm">
                    <span>
                      <strong>Skladište:</strong> {tireSet.storageLocation.name}
                    </span>
                    {tireSet.shelfLocation && (
                      <span>
                        <strong>Lokacija:</strong> {tireSet.shelfLocation}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {results.length === 0 && searchQuery && !isLoading && (
          <div className="text-center py-8 text-gray-500">
            Nema rezultata za pretragu "{searchQuery}"
          </div>
        )}
      </div>
    </div>
  )
}
