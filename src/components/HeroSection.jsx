import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { Menu, Play, X } from 'lucide-react'
import heroPortrait from '../assets/hero-portrait.webp'
import { SITE_CONFIG } from '../data/portfolioData'

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
]

export default function HeroSection({ onOpenContact, onOpenReel }) {
  const heroRef = useRef(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 38,
    damping: 22,
    restDelta: 0.001,
  })

  const portraitY = useTransform(smoothProgress, [0, 1], ['0%', '8%'])
  const portraitScale = useTransform(smoothProgress, [0, 1], [1.01, 1.07])
  const titleY = useTransform(smoothProgress, [0, 1], ['0%', '-5%'])

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#060606]"
    >
      {/* Background atmospheric crimson rim glow */}
      <div className="hero-rim-glow pointer-events-none absolute inset-0 z-[1]" />

      {/* User's B&W Cinematographer Portrait centered with seamless dark vignette */}
      <motion.div
        style={{ y: portraitY, scale: portraitScale }}
        className="pointer-events-none absolute inset-0 z-[2] flex items-center justify-center"
      >
        <div className="relative h-full w-full max-w-[980px]">
          <img
            src={heroPortrait}
            alt="Shubham behind a Sony cinema camera on tripod"
            className="h-full w-full object-cover object-[42%_26%] opacity-[0.88] contrast-[1.18] brightness-[0.82] grayscale"
          />
          {/* Deep multi-layer vignette melting edges into pure obsidian */}
          <div className="hero-portrait-vignette absolute inset-0" />
        </div>
      </motion.div>

      {/* Extra full-bleed bottom & side obsidian fade for ultra-wide monitors */}
      <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-r from-[#060606] via-transparent to-[#060606] opacity-90" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-44 bg-gradient-to-t from-[#060606] via-[#060606]/70 to-transparent" />

      {/* Architectural vertical hairline grid lines (matching reference framing) */}
      <div className="pointer-events-none absolute inset-0 z-[5] hidden lg:block">
        <div className="absolute inset-y-0 left-[21.5%] w-px bg-white/[0.09]" />
        <div className="absolute inset-y-0 right-[21.5%] w-px bg-white/[0.09]" />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full flex-col justify-between px-6 py-7 md:px-10 md:py-9 lg:px-0 lg:py-0">
        {/* TOP BAR */}
        <header className="relative grid w-full grid-cols-12 items-start lg:px-10 lg:pt-9">
          {/* Top-left stacked tagline */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-8 sm:col-span-6 lg:col-span-3 lg:pl-4"
          >
            <a href="#home" className="group block w-fit">
              <p className="font-display text-[22px] font-extrabold uppercase leading-[0.88] tracking-[0.01em] text-[#f2efe9] sm:text-[26px] xl:text-[31px]">
                Crafting Truth
                <br />
                Through The Lens Of
                <br />
                <span className="text-[#dc1430]">Silence</span> And{' '}
                <span className="text-[#dc1430]">Motion</span>
                <span className="text-[#f2efe9]">.</span>
              </p>
            </a>
          </motion.div>

          {/* Center spacer */}
          <div className="hidden lg:col-span-4 lg:block" />

          {/* Vertical right-aligned navigation (positioned left of right hairline) */}
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Primary Navigation"
            className="hidden flex-col items-end gap-2.5 lg:col-span-2 lg:flex lg:pr-8 lg:pt-0.5"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#d7d3cb] transition-colors hover:text-white"
              >
                <span className="h-[1px] w-0 bg-[#dc1430] transition-all duration-300 group-hover:w-3" />
                <span>{item.label}</span>
              </a>
            ))}
          </motion.nav>

          {/* Far top-right crimson CTA button */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-4 flex items-center justify-end gap-3 sm:col-span-6 lg:col-span-3 lg:pl-4 lg:pr-2"
          >
            <button
              type="button"
              onClick={onOpenContact}
              className="hidden w-full max-w-[230px] cursor-pointer bg-[#dc1430] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#f21d3b] hover:shadow-[0_0_28px_rgba(220,20,48,0.4)] sm:block"
            >
              Talk To Me
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="flex h-10 w-10 items-center justify-center border border-white/15 bg-black/50 text-[#f2efe9] backdrop-blur-sm lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </motion.div>
        </header>

        {/* Mobile dropdown navigation */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex flex-col gap-3 border border-white/12 bg-[#0a0a0a]/95 p-5 backdrop-blur-md lg:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-white/8 pb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#f2efe9] hover:text-[#dc1430]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                onOpenContact()
              }}
              className="mt-2 bg-[#dc1430] py-3.5 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              Talk To Me
            </button>
          </motion.div>
        )}

        {/* LOWER HERO COMPOSITION */}
        <motion.div
          style={{ y: titleY }}
          className="relative mt-auto grid w-full grid-cols-1 items-end gap-8 pb-6 pt-32 lg:grid-cols-12 lg:gap-0 lg:px-0 lg:pb-10"
        >
          {/* Massive Display Name (anchored cleanly to left hairline on desktop) */}
          <div className="lg:col-span-9 lg:pl-[21.5%]">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative select-none"
            >
              <p className="font-mono-tech mb-2 flex items-center gap-2.5 text-[10px] uppercase tracking-[0.28em] text-[#b4b0a8] sm:text-[11px] lg:pl-1">
                <span className="inline-block h-[1px] w-6 bg-[#dc1430]" />
                {SITE_CONFIG.role}
              </p>
              <h1 className="font-display font-black uppercase leading-[0.81] tracking-[-0.015em] text-[#f2efe9]">
                <span className="block text-[clamp(4.4rem,11vw,9.6rem)]">
                  {SITE_CONFIG.firstName}
                </span>
                <span className="block text-[clamp(5.2rem,14vw,12.8rem)]">
                  {SITE_CONFIG.secondName}
                </span>
              </h1>
            </motion.div>
          </div>

          {/* Right rail editorial bio paragraph (matching exact reference position) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-3 lg:pl-6 lg:pr-10 lg:pb-24"
          >
            <p className="max-w-[260px] text-[13px] leading-[1.6] text-[#c4c0b8] md:text-[14px]">
              &ldquo;{SITE_CONFIG.manifesto}&rdquo;
            </p>

            {/* Tasteful interactive showreel trigger */}
            <button
              type="button"
              onClick={onOpenReel}
              className="group flex w-fit items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f2efe9] transition-colors hover:text-[#dc1430]"
            >
              <span className="flex h-9 w-9 items-center justify-center border border-white/25 transition-all group-hover:border-[#dc1430] group-hover:bg-[#dc1430] group-hover:text-white">
                <Play className="h-3.5 w-3.5 fill-current pl-0.5" />
              </span>
              <span>Watch Showreel</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Minimal viewfinder metadata bottom strip */}
        <div className="font-mono-tech flex items-center justify-between border-t border-white/[0.07] pt-3 text-[10px] uppercase tracking-[0.22em] text-[#7a7772] lg:px-10 lg:pb-4">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 text-[#c4c0b8]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#dc1430] animate-rec-pulse" />
              REC
            </span>
            <span className="hidden sm:inline">24.000 FPS</span>
            <span className="hidden md:inline">ANAMORPHIC 2.39:1</span>
          </div>
          <a
            href="#work"
            className="transition-colors hover:text-[#f2efe9]"
          >
            Scroll to Explore ↓
          </a>
        </div>
      </div>
    </section>
  )
}
