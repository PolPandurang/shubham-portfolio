import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import AboutSection from './components/AboutSection'
import ContactModal from './components/ContactModal'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import ScreeningModal from './components/ScreeningModal'
import WorkSection from './components/WorkSection'
import { PROJECTS } from './data/portfolioData'

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)

  const handleOpenReel = () => {
    setActiveProject(PROJECTS[0])
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#060606] text-[#f2efe9]">
        {/* Persistent subtle 35mm cinema grain */}
        <div className="film-grain" aria-hidden="true" />

        <main>
          <HeroSection
            onOpenContact={() => setContactOpen(true)}
            onOpenReel={handleOpenReel}
          />
          <WorkSection onSelectProject={(project) => setActiveProject(project)} />
          <AboutSection onOpenContact={() => setContactOpen(true)} />
        </main>

        <Footer onOpenContact={() => setContactOpen(true)} />

        <ContactModal
          isOpen={contactOpen}
          onClose={() => setContactOpen(false)}
        />

        <ScreeningModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onInquire={() => {
            setActiveProject(null)
            setContactOpen(true)
          }}
        />
      </div>
    </MotionConfig>
  )
}
