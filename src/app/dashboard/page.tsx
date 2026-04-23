import { getUser } from '@/app/auth/actions'
import { getProjects } from '@/app/dashboard/actions'
import { ProjectsList } from '@/components/ProjectsList'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const result = await getUser()

  if (!result || !result.user) {
    redirect('/login')
  }

  const projects = await getProjects()

  return (
    <div className="max-w-7xl mx-auto w-full px-6 py-8 space-y-8">
      {/* Welcome Section */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {result.profile?.name?.split(' ')[0] || 'User'}
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's an overview of your projects and tasks.
        </p>
      </section>

      {/* Stats Cards */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Projects', value: projects.length },
          { label: 'Total Tasks', value: '0' }, // Placeholder for now
          { label: 'Completed Tasks', value: '0' },
          { label: 'Pending Tasks', value: '0' },
        ].map((stat, i) => (
          <div key={i} className="p-6 bg-card border border-border rounded-xl">
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            <p className="text-3xl font-bold mt-2">{stat.value}</p>
          </div>
        ))}
      </section>

      {/* Projects List */}
      <ProjectsList initialProjects={projects} userRole={result.profile?.role} />
    </div>
  )
}
