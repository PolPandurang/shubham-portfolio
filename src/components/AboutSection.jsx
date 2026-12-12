import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, Phone, User } from 'lucide-react'
import heroPortrait from '../assets/hero-portrait.webp'
import { CAMERA_EXPERIENCE, SITE_CONFIG, STATS } from '../data/portfolioData'

export default function AboutSection({ onOpenContact }) {
  return (
    <section
      id="about"
      className="relative border-t border-white/10 bg-[#080808] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left framed portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/12 bg-black">
              <img
                src={heroPortrait}
                alt="Shubham Pawar on set framing a scene"
                className="h-full w-full object-cover object-[42%_28%] contrast-[1.16] brightness-[0.88] grayscale"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
              <div className="font-mono-tech absolute bottom-5 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/80">
                <span>{SITE_CONFIG.firstName} {SITE_CONFIG.secondName}</span>
                <span className="text-[#dc1430]">On Set · B&amp;W</span>
              </div>
            </div>
          </motion.div>

          {/* Right editorial narrative + details + stats + kit */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 1.0, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.24em] text-[#dc1430]">
                02 / Approach &amp; Philosophy
              </p>
              <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight text-[#f2efe9] md:text-7xl">
                Light Is How
                <br />
                Silence <span className="text-[#dc1430]">Speaks.</span>
              </h2>

              <div className="mt-7 max-w-2xl space-y-4 text-[15px] leading-[1.8] text-[#bcb8b0] md:text-base">
                <p>
                  I believe cinematography is more than just creating beautiful images; it&rsquo;s about telling stories through visuals.
                </p>
                <p>
                  My approach is rooted in understanding the emotion, mood and world of a story, and translating them into meaningful visual experiences. I focus on lighting, composition, camera movement and colour to create frames that feel natural, intentional and connected to the narrative.
                </p>
                <p>
                  For me, every frame should have a purpose, every light should contribute to the mood, and every visual choice should serve the story.
                </p>
                <p className="text-[#f2efe9]">
                  My goal is to create visuals that don&rsquo;t just look cinematic, but make the audience feel something.
                </p>
              </div>

              {/* Cinematographer Details */}
              <div className="mt-8 grid max-w-2xl gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div className="border border-white/8 bg-[#0e0e0e] px-4 py-3">
                  <p className="font-mono-tech flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#8d8a84]">
                    <User className="h-3 w-3 text-[#dc1430]" />
                    Name
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#f2efe9]">
                    {SITE_CONFIG.fullName}
                  </p>
                </div>

                <a
                  href={SITE_CONFIG.phoneHref}
                  className="group border border-white/8 bg-[#0e0e0e] px-4 py-3 transition-colors hover:border-[#dc1430]/60"
                >
                  <p className="font-mono-tech flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#8d8a84]">
                    <Phone className="h-3 w-3 text-[#dc1430]" />
                    Mobile
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#f2efe9] group-hover:text-[#dc1430]">
                    {SITE_CONFIG.phone}
                  </p>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group border border-white/8 bg-[#0e0e0e] px-4 py-3 transition-colors hover:border-[#dc1430]/60"
                >
                  <p className="font-mono-tech flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#8d8a84]">
                    <Mail className="h-3 w-3 text-[#dc1430]" />
                    Email
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#f2efe9] group-hover:text-[#dc1430]">
                    {SITE_CONFIG.email}
                  </p>
                </a>

                <a
                  href={SITE_CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-white/8 bg-[#0e0e0e] px-4 py-3 transition-colors hover:border-[#dc1430]/60"
                >
                  <p className="font-mono-tech flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#8d8a84]">
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3 w-3 text-[#dc1430]" />
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#f2efe9] group-hover:text-[#dc1430]">
                    {SITE_CONFIG.instagramHandle}
                  </p>
                </a>
              </div>
            </div>

            {/* Stats row */}
            <div className="my-10 grid grid-cols-2 gap-8 border-y border-white/10 py-7">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-5xl font-extrabold text-[#f2efe9] md:text-6xl">
                    {stat.value}
                  </p>
                  <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-[0.18em] text-[#8d8a84]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Camera Systems & Equipment Experience */}
            <div>
              <p className="font-mono-tech mb-2 text-[10px] uppercase tracking-[0.22em] text-[#dc1430]">
                {CAMERA_EXPERIENCE.heading}
              </p>
              <p className="mb-4 text-sm text-[#9a9791]">
                {CAMERA_EXPERIENCE.intro}
              </p>
              <div className="grid gap-3 sm:grid-cols-3">
                {CAMERA_EXPERIENCE.cameras.map((camera) => (
                  <div
                    key={camera}
                    className="border border-white/10 bg-[#0e0e0e] px-4 py-3.5 text-center transition-colors hover:border-[#dc1430]/60"
                  >
                    <p className="font-display text-2xl font-bold uppercase tracking-wide text-[#f2efe9]">
                      {camera}
                    </p>
                  </div>
                ))}
              </div>
              <p className="font-mono-tech mt-4 text-[10px] uppercase tracking-[0.22em] text-[#8d8a84]">
                {CAMERA_EXPERIENCE.tagline}
              </p>

              <button
                type="button"
                onClick={onOpenContact}
                className="mt-8 bg-[#dc1430] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#f21d3b]"
              >
                Request Full Gear List &amp; Availability
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
