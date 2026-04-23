'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signup } from '@/app/auth/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { UserRole } from '@/types'
import { createClient } from '@/utils/supabase/client'
import { User, ShieldCheck } from 'lucide-react'

export default function SignupPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    role: 'member' as UserRole,
  })
  const [loading, setLoading] = useState(false)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const router = useRouter()
  const supabase = createClient()

  const updateFormData = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      if (!formData.email || !formData.password) {
        toast.error('Please fill in all fields')
        return
      }
      if (formData.password.length < 6) {
        toast.error('Password must be at least 6 characters')
        return
      }
      setStep(2)
    }
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name) {
      toast.error('Please enter your name')
      return
    }
    setLoading(true)

    try {
      let avatarUrl = ''

      if (avatarFile) {
        const fileExt = avatarFile.name.split('.').pop()
        const fileName = `${Math.random()}.${fileExt}`
        const filePath = `avatars/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(filePath, avatarFile)

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from('avatars')
          .getPublicUrl(filePath)
        
        avatarUrl = publicUrl
      }

      const result = await signup(
        formData.email,
        formData.password,
        formData.name,
        formData.role,
        avatarUrl
      )

      if (result.error) {
        toast.error(result.error)
      } else {
        toast.success('Account created! Please check your email or log in.')
        router.push('/login')
      }
    } catch (error: any) {
      toast.error(error.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-background">
      <Card className="w-full max-w-md border-border/40 bg-card/50 backdrop-blur-xl shadow-2xl overflow-hidden glass-card">
        <CardHeader className="space-y-3 pb-8 text-center">
          <div className="mx-auto flex gap-2 justify-center mb-2">
            <div className={`h-1.5 w-12 rounded-full transition-all duration-500 ${step === 1 ? 'bg-primary' : 'bg-primary/20'}`} />
            <div className={`h-1.5 w-12 rounded-full transition-all duration-500 ${step === 2 ? 'bg-primary' : 'bg-primary/20'}`} />
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight">Create Account</CardTitle>
          <CardDescription className="text-muted-foreground text-base">
            {step === 1 ? 'Step 1: Account Credentials' : 'Step 2: Profile Information'}
          </CardDescription>
        </CardHeader>

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <form onSubmit={handleNext}>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium ml-1">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={updateFormData}
                      required
                      className="bg-background/50 border-border/50 focus:border-primary/50 transition-all h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password", title="Password" className="text-sm font-medium ml-1">Password</Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={updateFormData}
                      required
                      className="bg-background/50 border-border/50 focus:border-primary/50 transition-all h-11"
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-6 pt-2 pb-10">
                  <Button type="submit" className="w-full h-11 text-base font-semibold interactive-element">
                    Continue
                  </Button>
                  <div className="text-sm text-center text-muted-foreground">
                    Already have an account?{' '}
                    <Link href="/login" className="text-primary hover:underline font-semibold">
                      Sign In
                    </Link>
                  </div>
                </CardFooter>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <form onSubmit={handleSignup}>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium ml-1">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={updateFormData}
                      required
                      disabled={loading}
                      className="bg-background/50 border-border/50 focus:border-primary/50 transition-all h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role" className="text-sm font-medium ml-1">Role</Label>
                    <Select
                      value={formData.role}
                      onValueChange={(val) => setFormData({ ...formData, role: val as UserRole })}
                      disabled={loading}
                    >
                      <SelectTrigger className="bg-background/50 border-border/50 focus:border-primary/50 transition-all h-11">
                        <SelectValue placeholder="Select your role" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="member">
                          <div className="flex items-center">
                            <User className="mr-2 h-4 w-4" />
                            <span>Team Member</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="leader">
                          <div className="flex items-center">
                            <ShieldCheck className="mr-2 h-4 w-4" />
                            <span>Team Leader</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="avatar" className="text-sm font-medium ml-1">Profile Photo (Optional)</Label>
                    <Input
                      id="avatar"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
                      disabled={loading}
                      className="bg-background/50 border-border/50 file:text-primary file:font-semibold h-11"
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex gap-4 pt-2 pb-10">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 h-11 font-semibold interactive-element"
                    onClick={() => setStep(1)}
                    disabled={loading}
                  >
                    Back
                  </Button>
                  <Button type="submit" className="flex-[2] h-11 text-base font-semibold interactive-element" disabled={loading}>
                    {loading ? 'Creating...' : 'Finish'}
                  </Button>
                </CardFooter>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </div>
  )
}

