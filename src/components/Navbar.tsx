'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CloudRain, Activity, Brain, Plane, BarChart3 } from 'lucide-react'

export default function Navbar() {
  const pathname = usePathname()

  const links = [
    { href: '/', label: 'Dashboard', icon: Activity },
    { href: '/monitor', label: 'Live Monitor', icon: CloudRain },
    { href: '/prediction', label: 'AI Engine', icon: Brain },
    { href: '/fleet', label: 'Fleet', icon: Plane },
    { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  ]

  return (
    <nav className="bg-gradient-to-r from-blue-900 to-blue-800 text-white shadow-xl border-b border-blue-700">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <CloudRain className="w-8 h-8 text-blue-300" />
            <span className="text-xl font-bold">Project Varsha</span>
            <span className="text-xs bg-yellow-500 text-black px-2 py-1 rounded">DEMO</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-1">
            {links.map((link) => {
              const Icon = link.icon
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
                    isActive
                      ? 'bg-blue-700 text-white'
                      : 'text-blue-200 hover:bg-blue-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block text-sm">
              <div className="text-blue-200">System Status</div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs">Operational</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden px-4 pb-4">
        <div className="flex space-x-2 overflow-x-auto">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg whitespace-nowrap ${
                  isActive ? 'bg-blue-700' : 'bg-blue-800/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{link.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
