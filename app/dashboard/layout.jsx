'use client'

import { UserButton } from "@clerk/nextjs"
import Link from "next/link"
import { useUser } from '@clerk/nextjs'
import { usePathname } from 'next/navigation'
import { redirect } from 'next/navigation'
import { useEffect } from 'react'

export default function DashboardLayout({ children }) {
  const { user, isLoaded } = useUser()
  const pathname = usePathname()
  
  useEffect(() => {
    if (isLoaded && !user) {
      redirect('/sign-in')
    }
  }, [isLoaded, user])

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '🏠' },
    { href: '/dashboard/personal', label: 'Personal Details', icon: '👤' },
    { href: '/dashboard/education', label: 'Education', icon: '🎓' },
    { href: '/dashboard/experience', label: 'Experience', icon: '💼' },
    { href: '/dashboard/projects', label: 'Projects', icon: '🚀' },
    { href: '/dashboard/preview', label: 'Preview', icon: '👁️' }
  ]

  const isActiveRoute = (href) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard'
    }
    return pathname.startsWith(href)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
                Portfolio Builder
              </Link>
              <div className="hidden lg:flex space-x-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActiveRoute(item.href)
                        ? 'bg-blue-100 text-blue-700 border border-blue-200'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <span className="mr-2">{item.icon}</span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link 
                href={`/portfolio/${user.id}`}
                target="_blank"
                className="hidden sm:inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md transition-colors"
              >
                <span className="mr-1">🌐</span>
                View Portfolio →
              </Link>
              <div className="flex items-center space-x-2">
                <div className="hidden sm:block text-right">
                  <div className="text-sm font-medium text-gray-900">
                    {user.firstName} {user.lastName}
                  </div>
                  <div className="text-xs text-gray-500">
                    {user.emailAddresses[0]?.emailAddress}
                  </div>
                </div>
                <UserButton 
                  appearance={{
                    elements: {
                      avatarBox: "w-8 h-8"
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="lg:hidden bg-white border-b">
        <div className="px-4 py-2">
          <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center whitespace-nowrap px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActiveRoute(item.href)
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>
          
          {/* Mobile View Portfolio Link */}
          <div className="mt-2 sm:hidden">
            <Link 
              href={`/portfolio/${user.id}`}
              target="_blank"
              className="inline-flex items-center text-blue-600 hover:text-blue-800 text-sm font-medium bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-md transition-colors"
            >
              <span className="mr-1">🌐</span>
              View Live Portfolio →
            </Link>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center text-sm text-gray-500">
            <Link href="/dashboard" className="hover:text-gray-700">
              Dashboard
            </Link>
            {pathname !== '/dashboard' && (
              <>
                <span className="mx-2">→</span>
                <span className="text-gray-900 font-medium">
                  {navItems.find(item => isActiveRoute(item.href) && item.href !== '/dashboard')?.label || 'Page'}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center text-sm text-gray-500">
            Built with ❤️ using Next.js and Clerk
          </div>
        </div>
      </footer>
    </div>
  )
}
