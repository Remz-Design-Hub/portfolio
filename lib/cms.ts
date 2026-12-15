import { createCms } from 'v0-cms'
import config from '@/v0-cms.config'

export const cms = createCms({ config })

export type Project = {
  slug: string
  title: string
  category: '2D Animation' | '3D Animation' | 'Graphic Design'
  role?: string
  tools: string[]
  badge?: string
  summary: string
  goal: string
  process: string
  result: string
  embedUrl?: string
  gallery: string[]
  cover: string
}

export async function getPublishedProjects(): Promise<Project[]> {
  const entries = await cms.getEntries('projects')
  return entries
    .filter((entry) => entry.data.status === 'published')
    .map(({ slug, data }) => ({
      slug,
      title: data.title,
      category: data.category,
      role: data.role,
      tools: data.tools ?? [],
      badge: data.badge,
      summary: data.summary,
      goal: data.goal,
      process: data.process,
      result: data.result,
      embedUrl: data.embedUrl,
      gallery: data.gallery ?? [],
      cover: data.cover,
    }))
}

export async function getProfile() {
  const profile = await cms.getEntry('profile', 'main')
  if (!profile) throw new Error('Missing .v0-cms/profile/main.md')
  return profile.data
}
