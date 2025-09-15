
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')

    if (!query) {
      return NextResponse.json({ error: 'Search query required' }, { status: 400 })
    }

    // Search tire sets by setNumber, client name, license plate, or vehicle make/model
    const tireSets = await prisma.tireSet.findMany({
      where: {
        OR: [
          { setNumber: { contains: query, mode: 'insensitive' } },
          { vehicle: { client: { firstName: { contains: query, mode: 'insensitive' } } } },
          { vehicle: { client: { lastName: { contains: query, mode: 'insensitive' } } } },
          { vehicle: { licensePlate: { contains: query, mode: 'insensitive' } } },
          { vehicle: { make: { contains: query, mode: 'insensitive' } } },
          { vehicle: { model: { contains: query, mode: 'insensitive' } } },
          { brand: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        vehicle: {
          include: {
            client: true,
          },
        },
        storageLocation: true,
      },
      orderBy: {
        setNumber: 'asc',
      },
    })

    return NextResponse.json(tireSets)
  } catch (error) {
    console.error('Error searching tire sets:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
