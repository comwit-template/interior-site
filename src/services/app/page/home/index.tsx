'use client'

import { Hero } from './hero'
import { ProcessSection } from './process-section'
import { WorksSection } from './works-section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorksSection />
      <ProcessSection />
    </>
  )
}
