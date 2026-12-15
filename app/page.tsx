import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Showreel } from '@/components/showreel'
import { WorkSection } from '@/components/work-section'
import { AboutSection } from '@/components/about-section'
import { ContactFooter } from '@/components/contact-footer'
import { getProfile, getPublishedProjects } from '@/lib/cms'

export default async function HomePage() {
  const [profile, projects] = await Promise.all([getProfile(), getPublishedProjects()])

  return (
    <>
      <SiteHeader email={profile.email} />
      <main>
        <Hero
          name={profile.name}
          positioning={profile.positioning}
          availability={profile.availability}
          pitch={profile.pitch}
        />
        <Showreel url={profile.showreelUrl} />
        <WorkSection projects={projects} />
        <AboutSection bio={profile.bio} tools={profile.tools ?? []} />
      </main>
      <ContactFooter name={profile.name} email={profile.email} facebook={profile.facebook} />
    </>
  )
}
