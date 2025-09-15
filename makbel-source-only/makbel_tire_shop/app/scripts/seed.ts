
import { PrismaClient, UserRole, TireSeason, TireCondition, ServiceType } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create test user (required)
  const testUserEmail = 'john@doe.com'
  const existingTestUser = await prisma.user.findUnique({
    where: { email: testUserEmail }
  })

  if (!existingTestUser) {
    const hashedPassword = await bcrypt.hash('johndoe123', 12)
    await prisma.user.create({
      data: {
        email: testUserEmail,
        password: hashedPassword,
        firstName: 'John',
        lastName: 'Doe',
        role: 'SUPER_ADMIN'
      }
    })
    console.log('✅ Test user created')
  }

  // Create MAKBEL admin user
  const makbelAdminEmail = 'admin@makbel.ba'
  const existingMakbelUser = await prisma.user.findUnique({
    where: { email: makbelAdminEmail }
  })

  if (!existingMakbelUser) {
    const hashedPassword = await bcrypt.hash('admin123', 12)
    await prisma.user.create({
      data: {
        email: makbelAdminEmail,
        password: hashedPassword,
        firstName: 'MAKBEL',
        lastName: 'Administrator',
        role: 'SUPER_ADMIN'
      }
    })
    console.log('✅ MAKBEL admin user created')
  }

  // Create regular admin user
  const regularAdminEmail = 'manager@makbel.ba'
  const existingRegularAdmin = await prisma.user.findUnique({
    where: { email: regularAdminEmail }
  })

  if (!existingRegularAdmin) {
    const hashedPassword = await bcrypt.hash('manager123', 12)
    await prisma.user.create({
      data: {
        email: regularAdminEmail,
        password: hashedPassword,
        firstName: 'Marko',
        lastName: 'Petrović',
        role: 'OWNER_MANAGER'
      }
    })
    console.log('✅ Regular admin user created')
  }

  // Create storage locations
  const storageLocations = [
    {
      name: 'Glavno Skladište',
      address: 'Džemala Bijedića 162, 71000 Sarajevo',
      description: 'Glavno skladište u okviru MAKBEL poslovnice',
      capacity: 1000,
      active: true
    },
    {
      name: 'Skladište A',
      address: 'Lokacija A, Sarajevo',
      description: 'Dodatno skladište za sezonske gume',
      capacity: 500,
      active: true
    },
    {
      name: 'Skladište B',
      address: 'Lokacija B, Sarajevo',
      description: 'Skladište za inventar novih guma',
      capacity: 300,
      active: true
    }
  ]

  for (const location of storageLocations) {
    const existing = await prisma.storageLocation.findFirst({
      where: { name: location.name }
    })
    if (!existing) {
      await prisma.storageLocation.create({ data: location })
      console.log(`✅ Storage location "${location.name}" created`)
    }
  }

  // Create sample clients
  const sampleClients = [
    {
      firstName: 'Marko',
      lastName: 'Petrović',
      email: 'marko.petrovic@email.com',
      phone: '+387 61 123 456',
      address: 'Sarajevska 1, 71000 Sarajevo',
      city: 'Sarajevo',
      zipCode: '71000'
    },
    {
      firstName: 'Ana',
      lastName: 'Nikolić',
      email: 'ana.nikolic@email.com',
      phone: '+387 61 234 567',
      address: 'Bulevar Meše Selimovića 10, 71000 Sarajevo',
      city: 'Sarajevo',
      zipCode: '71000'
    },
    {
      firstName: 'Stefan',
      lastName: 'Jovanović',
      email: 'stefan.jovanovic@email.com',
      phone: '+387 61 345 678',
      address: 'Zmaja od Bosne 8, 71000 Sarajevo',
      city: 'Sarajevo',
      zipCode: '71000'
    }
  ]

  for (const clientData of sampleClients) {
    const existing = await prisma.client.findUnique({
      where: { email: clientData.email }
    })
    if (!existing) {
      await prisma.client.create({ data: clientData })
      console.log(`✅ Client "${clientData.firstName} ${clientData.lastName}" created`)
    }
  }

  // Create sample vehicles and tire sets
  const clients = await prisma.client.findMany({ take: 3 })
  const storageLocation = await prisma.storageLocation.findFirst()

  if (clients.length > 0 && storageLocation) {
    const sampleVehicles = [
      {
        make: 'Volkswagen',
        model: 'Golf VII',
        year: 2018,
        licensePlate: 'SA 123-B-456',
        vin: 'WVWZZZAUZGW123456',
        clientId: clients[0]?.id || ''
      },
      {
        make: 'BMW',
        model: '320d',
        year: 2020,
        licensePlate: 'SA 789-C-012',
        vin: 'WBAVA31070A123456',
        clientId: clients[1]?.id || ''
      },
      {
        make: 'Mercedes-Benz',
        model: 'C 200',
        year: 2019,
        licensePlate: 'SA 345-D-678',
        vin: 'WDD2050461A123456',
        clientId: clients[2]?.id || ''
      }
    ]

    for (const vehicleData of sampleVehicles) {
      if (!vehicleData.clientId) continue
      
      const existing = await prisma.vehicle.findUnique({
        where: { licensePlate: vehicleData.licensePlate }
      })
      
      if (!existing) {
        const vehicle = await prisma.vehicle.create({ data: vehicleData })
        
        // Get the next set number
        const getNextSetNumber = async (): Promise<string> => {
          const lastTireSet = await prisma.tireSet.findFirst({
            where: {
              setNumber: {
                startsWith: 'MK-'
              }
            },
            orderBy: {
              setNumber: 'desc'
            }
          })

          if (!lastTireSet) {
            return 'MK-001'
          }

          const lastNumber = parseInt(lastTireSet.setNumber.split('-')[1])
          const nextNumber = (lastNumber + 1).toString().padStart(3, '0')
          return `MK-${nextNumber}`
        }

        // Add sample tire sets
        const tireSets = [
          {
            setNumber: await getNextSetNumber(),
            width: 205,
            aspectRatio: 55,
            diameter: 16,
            season: TireSeason.SUMMER,
            brand: 'Michelin',
            model: 'Primacy 4',
            quantity: 4,
            treadDepth: 8.0,
            condition: TireCondition.EXCELLENT,
            dotCode: '2319',
            stored: true,
            storageDate: new Date('2023-11-01'),
            shelfLocation: 'Red A-1',
            vehicleId: vehicle.id,
            storageLocationId: storageLocation.id
          },
          {
            setNumber: await getNextSetNumber(),
            width: 205,
            aspectRatio: 55,
            diameter: 16,
            season: TireSeason.WINTER,
            brand: 'Continental',
            model: 'WinterContact TS 860',
            quantity: 4,
            treadDepth: 6.5,
            condition: TireCondition.GOOD,
            dotCode: '4418',
            stored: false,
            shelfLocation: null,
            vehicleId: vehicle.id
          }
        ]

        for (const tireSetData of tireSets) {
          // Skip if tire set with this setNumber already exists
          const existingTireSet = await prisma.tireSet.findUnique({
            where: { setNumber: tireSetData.setNumber }
          })
          
          if (!existingTireSet) {
            await prisma.tireSet.create({ data: tireSetData })
          }
        }
        
        console.log(`✅ Vehicle "${vehicleData.make} ${vehicleData.model}" with tire sets created`)
      }
    }
  }

  // Create sample inventory items
  const sampleInventory = [
    {
      width: 195,
      aspectRatio: 65,
      diameter: 15,
      season: TireSeason.SUMMER,
      brand: 'Michelin',
      model: 'Energy Saver+',
      quantity: 20,
      minStock: 5,
      purchasePrice: 85.00,
      sellingPrice: 120.00,
      supplier: 'Michelin Distributor BiH',
      storageLocationId: storageLocation?.id
    },
    {
      width: 205,
      aspectRatio: 55,
      diameter: 16,
      season: TireSeason.WINTER,
      brand: 'Continental',
      model: 'WinterContact TS 860',
      quantity: 15,
      minStock: 8,
      purchasePrice: 95.00,
      sellingPrice: 135.00,
      supplier: 'Continental BiH',
      storageLocationId: storageLocation?.id
    },
    {
      width: 225,
      aspectRatio: 50,
      diameter: 17,
      season: TireSeason.SUMMER,
      brand: 'Pirelli',
      model: 'P Zero',
      quantity: 12,
      minStock: 6,
      purchasePrice: 150.00,
      sellingPrice: 210.00,
      supplier: 'Pirelli Balkans',
      storageLocationId: storageLocation?.id
    },
    {
      width: 185,
      aspectRatio: 60,
      diameter: 14,
      season: TireSeason.ALL_SEASON,
      brand: 'Goodyear',
      model: 'Vector 4Seasons Gen-3',
      quantity: 8,
      minStock: 10, // This will trigger low stock alert
      purchasePrice: 75.00,
      sellingPrice: 110.00,
      supplier: 'Goodyear Dunlop',
      storageLocationId: storageLocation?.id
    }
  ]

  for (const inventoryData of sampleInventory) {
    if (!inventoryData.storageLocationId) continue
    
    // Check if similar item exists
    const existing = await prisma.inventoryItem.findFirst({
      where: {
        width: inventoryData.width,
        aspectRatio: inventoryData.aspectRatio,
        diameter: inventoryData.diameter,
        season: inventoryData.season,
        brand: inventoryData.brand,
        model: inventoryData.model,
        storageLocationId: inventoryData.storageLocationId
      }
    })

    if (!existing) {
      await prisma.inventoryItem.create({ data: inventoryData })
      console.log(`✅ Inventory item "${inventoryData.brand} ${inventoryData.width}/${inventoryData.aspectRatio}R${inventoryData.diameter}" created`)
    }
  }

  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
