import { PortfolioApp } from '@/components/portfolio/portfolio-app'
import { cms } from '@/lib/cms'

export default async function Page() {
  const entries = await cms.getEntries('projects')
  const projects = entries
    .filter((entry) => entry.data.status !== 'draft')
    .map((entry) => ({ slug: entry.slug, ...entry.data }))

  return <PortfolioApp projects={projects} />
}
