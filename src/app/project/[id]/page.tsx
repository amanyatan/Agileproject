import { getUser } from '@/app/auth/actions'
import { getProjectDetails } from '@/app/dashboard/actions'
import { Navbar } from '@/components/Navbar'
import { StoryBoard } from '@/components/StoryBoard'
import { redirect, notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'

export default async function ProjectPage({ params }: { params: { id: string } }) {
  const { id } = await params
  const result = await getUser()

  if (!result || !result.user) {
    redirect('/login')
  }

  try {
    const { project, stories } = await getProjectDetails(id)

    return (
      <div className="flex flex-col min-h-screen">
        <Navbar profile={result.profile} />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 space-y-6">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">{project.title}</h1>
              <p className="text-slate-500">{project.description}</p>
            </div>
          </div>

          <StoryBoard 
            projectId={project.id} 
            initialStories={stories} 
            userRole={result.profile?.role} 
          />
        </main>
      </div>
    )
  } catch (error) {
    console.error(error)
    notFound()
  }
}
