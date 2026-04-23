'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  FolderKanban, 
  CheckSquare, 
  User as UserIcon,
  Settings,
  LogOut
} from 'lucide-react'

export function Sidebar() {
  const pathname = usePathname()

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Projects', href: '/dashboard#projects', icon: FolderKanban },
    { name: 'My Tasks', href: '/dashboard#tasks', icon: CheckSquare },
    { name: 'Profile', href: '/profile', icon: UserIcon },
  ]

  return (
    <aside className="w-64 bg-card border-r border-border min-h-screen flex flex-col hidden md:flex">
      <div className="p-6 border-b border-border">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="bg-primary text-primary-foreground p-2 rounded-xl shadow-sm">
            <LayoutDashboard size={24} />
          </div>
          <span className="font-bold text-2xl tracking-tight text-foreground">
            AgileFlow
          </span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium ${
                isActive 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <item.icon size={20} />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-border space-y-2">
        <Link 
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <Settings size={20} />
          Settings
        </Link>
        <button
          onClick={async () => {
            const { logout } = await import('@/app/auth/actions')
            logout()
          }}
          className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium text-destructive hover:bg-destructive/10 w-full"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  )
}
