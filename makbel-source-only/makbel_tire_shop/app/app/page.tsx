
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Header from '@/components/header'
import MobileNav from '@/components/mobile-nav'
import Dashboard from '@/components/dashboard'

export default async function HomePage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/prijava')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Početna - MAKBEL Upravljanje Gumama
          </h1>
          <MobileNav />
        </div>
        <Dashboard />
      </main>
    </div>
  )
}
