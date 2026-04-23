'use client'

import { logout } from '@/app/auth/actions'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { UserProfile } from '@/types'
import { LayoutDashboard, LogOut, User as UserIcon } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ThemeToggle } from '@/components/ThemeToggle'

interface NavbarProps {
  profile: UserProfile | null
}

export function Navbar({ profile }: NavbarProps) {
  const initials = profile?.name
    ? profile.name.split(' ').map(n => n[0]).join('').toUpperCase()
    : 'U'

  return (
    <nav className="border-b border-border/20 bg-card/60 backdrop-blur-xl sticky top-0 z-50 transition-all">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="bg-primary text-primary-foreground p-2 rounded-xl shadow-lg interactive-element">
            <LayoutDashboard size={24} />
          </div>
          <span className="font-bold text-2xl tracking-tight bg-clip-text text-foreground group-hover:text-primary transition-colors">
            AgileFlow
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <div className="text-right hidden md:block space-y-0.5">
            <p className="text-sm font-bold leading-none tracking-tight">{profile?.name}</p>
            <div className="flex items-center justify-end gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                {profile?.role} • Online
              </p>
            </div>
          </div>
          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger render={
              <Button variant="ghost" className="relative h-12 w-12 rounded-full p-0 ring-2 ring-primary/20 ring-offset-2 ring-offset-background hover:ring-primary/40 transition-all interactive-element">
                <Avatar className="h-full w-full border-2 border-background shadow-sm">
                  <AvatarImage src={profile?.avatar_url || ''} alt={profile?.name} className="object-cover" />
                  <AvatarFallback className="bg-secondary text-secondary-foreground font-bold">{initials}</AvatarFallback>
                </Avatar>
              </Button>
            } />

            <DropdownMenuContent className="w-64 mt-2 p-2 bg-card border-border shadow-2xl glass-card" align="end" forceMount>
              <DropdownMenuLabel className="font-normal p-4">
                <div className="flex flex-col space-y-2">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-border">
                      <AvatarImage src={profile?.avatar_url || ''} alt={profile?.name} />
                      <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <p className="text-sm font-bold leading-none">{profile?.name}</p>
                      <p className="text-xs text-muted-foreground mt-1 capitalize">
                        {profile?.role}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-2 py-1 rounded-md bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-widest w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Status: Active
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border/20" />
              <DropdownMenuItem className="py-2.5 rounded-lg focus:bg-primary/10 transition-colors cursor-pointer">
                <UserIcon className="mr-3 h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Account Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="py-2.5 rounded-lg focus:bg-primary/10 transition-colors cursor-pointer">
                <LayoutDashboard className="mr-3 h-4 w-4 text-muted-foreground" />
                <span className="font-medium">My Projects</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border/20" />
              <DropdownMenuItem
                className="py-2.5 rounded-lg text-destructive focus:text-destructive focus:bg-destructive/10 transition-colors cursor-pointer"
                onClick={() => logout()}
              >
                <LogOut className="mr-3 h-4 w-4" />
                <span className="font-bold">Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  )
}

