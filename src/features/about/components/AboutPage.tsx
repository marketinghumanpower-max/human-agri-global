import { useEffect } from 'react'
import { AboutHero } from './AboutHero'
import { AboutIntro } from './AboutIntro'
import { VisionMission } from './VisionMission'
import { CoreValues } from './CoreValues'
import { CapabilitySection } from './CapabilitySection'
import { CertificationsSection } from '../../homepage/components/CertificationsSection'

export const AboutPage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="w-full min-h-screen bg-white">
      <AboutHero />
      <AboutIntro />
      <VisionMission />
      <CoreValues />
      <CapabilitySection />
      <CertificationsSection />
    </div>
  )
}

