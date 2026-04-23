import { getUser } from '@/app/auth/actions'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, LayoutDashboard, Shield, Zap, Users } from 'lucide-react'

export default async function IndexPage() {
  const result = await getUser()

  if (result?.user) {
    redirect('/dashboard')
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <header className="px-6 py-12 md:py-24 flex flex-col items-center text-center max-w-5xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20 mb-4 animate-fade-in">
          <Zap size={14} />
          <span>The future of agile is here</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
          Manage projects with <br />
          <span className="text-primary">unmatched simplicity.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          A premium, human-centered SaaS tool designed for modern teams. 
          AgileFlow streamlines your workflow without the clutter.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button size="lg" className="h-12 px-8 text-base font-semibold group interactive-element" render={
            <Link href="/signup" />
          }>
            Get Started
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
          </Button>
          <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold interactive-element" render={<Link href="/login" />}>
            Login
          </Button>
        </div>
      </header>

      {/* Features Grid */}
      <main className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: "Human-Centered",
            description: "Built with a focus on ease of use and professional aesthetics.",
            icon: Users
          },
          {
            title: "Lightning Fast",
            description: "No bloat, no lag. Just your data, exactly when you need it.",
            icon: Zap
          },
          {
            title: "Secure by Design",
            description: "Your projects are protected with enterprise-grade security.",
            icon: Shield
          }
        ].map((feature, i) => (
          <div 
            key={i}
            className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors space-y-4 glass-card"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <feature.icon size={24} />
            </div>
            <h3 className="text-xl font-bold">{feature.title}</h3>
            <p className="text-muted-foreground leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-border/50 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="text-primary" size={24} />
            <span className="font-bold text-xl tracking-tight">AgileFlow</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Contact</Link>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 AgileFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

