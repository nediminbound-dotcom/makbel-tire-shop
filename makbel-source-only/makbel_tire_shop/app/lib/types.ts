
import { User, Client, Vehicle, TireSet, StorageLocation, InventoryItem, Service, UserRole, TireSeason, TireCondition, ServiceType } from '@prisma/client'

export type {
  User,
  Client,
  Vehicle,
  TireSet,
  StorageLocation,
  InventoryItem,
  Service,
  UserRole,
  TireSeason,
  TireCondition,
  ServiceType
}

export interface ClientWithVehicles extends Client {
  vehicles: Vehicle[]
}

export interface VehicleWithTireSets extends Vehicle {
  tireSets: TireSet[]
  client: Client
}

export interface TireSetWithDetails extends TireSet {
  vehicle: VehicleWithClient
  storageLocation?: StorageLocation
}

export interface VehicleWithClient extends Vehicle {
  client: Client
}

export interface StorageLocationWithCounts extends StorageLocation {
  _count: {
    tireSets: number
    inventory: number
  }
}

export interface InventoryWithLocation extends InventoryItem {
  storageLocation?: StorageLocation
}

// Auth types
export interface AuthUser {
  id: string
  email: string
  firstName?: string | null
  lastName?: string | null
  role: UserRole
}

// Dashboard types
export interface DashboardStats {
  totalClients: number
  totalVehicles: number
  totalTireSets: number
  storedTireSets: number
  totalInventoryItems: number
  lowStockItems: number
  storageLocations: number
}

// Form types
export interface ClientFormData {
  firstName: string
  lastName: string
  email?: string
  phone?: string
  address?: string
  city?: string
  zipCode?: string
  notes?: string
}

export interface VehicleFormData {
  make: string
  model: string
  year?: number
  licensePlate?: string
  vin?: string
  engineInfo?: string
  notes?: string
  clientId: string
}

export interface TireSetFormData {
  width: number
  aspectRatio: number
  diameter: number
  season: TireSeason
  brand: string
  model?: string
  quantity: number
  treadDepth?: number
  condition: TireCondition
  dotCode?: string
  notes?: string
  stored: boolean
  storageDate?: Date
  retrievalDate?: Date
  vehicleId: string
  storageLocationId?: string
}

export interface InventoryFormData {
  width: number
  aspectRatio: number
  diameter: number
  season: TireSeason
  brand: string
  model?: string
  quantity: number
  minStock?: number
  purchasePrice?: number
  sellingPrice?: number
  supplier?: string
  notes?: string
  storageLocationId?: string
}

export interface StorageLocationFormData {
  name: string
  address?: string
  description?: string
  capacity?: number
  active: boolean
}
