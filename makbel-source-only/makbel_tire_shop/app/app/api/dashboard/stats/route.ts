
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch all stats in parallel
    const [
      totalClients,
      totalVehicles,
      totalTireSets,
      storedTireSets,
      totalInventoryItems,
      lowStockItems,
      storageLocations
    ] = await Promise.all([
      prisma.client.count(),
      prisma.vehicle.count(),
      prisma.tireSet.count(),
      prisma.tireSet.count({ where: { stored: true } }),
      prisma.inventoryItem.count(),
      prisma.inventoryItem.count({ where: { quantity: { lte: prisma.inventoryItem.fields.minStock } } }),
      prisma.storageLocation.count({ where: { active: true } })
    ])

    return NextResponse.json({
      totalClients,
      totalVehicles,
      totalTireSets,
      storedTireSets,
      totalInventoryItems,
      lowStockItems,
      storageLocations
    })
  } catch (error) {
    console.error('Dashboard stats error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dashboard stats' },
      { status: 500 }
    )
  }
}
