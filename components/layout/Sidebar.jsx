'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    { href: '/dashboard/personal', label: 'Personal Details', icon: '👤' },
    { href: '/dashboard/education', label: 'Education', icon: '🎓' },
    { href: '/dashboard/experience', label: 'Experience', icon: '💼' },
    { href: '/dashboard/projects', label: 'Projects', icon: '🚀' },
    { href: '/dashboard/preview', label: 'Preview', icon: '👁️' }
  ]

  return (
    <div className="w-64 bg-white shadow-sm min-h-screen border-r">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Dashboard</h2>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }
                `}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
