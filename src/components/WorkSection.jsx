import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, Film, Play, Tv } from 'lucide-react'
import { HORIZONTAL_SUB_TABS, PROJECTS, SHOWREEL_MARQUEE, WORK_TABS } from '../data/portfolioData'

function isLeadDop(project) {
  return project.role === 'Director of Photography (DOP)'
}

function getRoleRank(project) {
  if (isLeadDop(project)) return 0
  if (project.role.includes('2nd DOP') || project.role.includes('Second Unit')) return 1
  return 2
}

function ProjectCard({ project, idx, featured, onSelectProject }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.85, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => onSelectProject(project)}
      className={`group relative flex cursor-pointer flex-col transition-all duration-300 ${
        featured
          ? 'border border-[#dc1430]/35 bg-[#0c0c0c] shadow-[0_18px_50px_rgba(0,0,0,0.45)] hover:border-[#dc1430]'
          : 'border border-white/10 bg-[#090909] hover:border-white/30'
      }`}
    >
      {/* Top crimson signature accent bar for primary DOP projects */}
      {featured && (
        <div className="absolute inset-x-0 top-0 z-10 h-[2px] bg-[#dc1430]" />
      )}

      {/* Real YouTube thumbnail or clean minimal platform frame */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0e0e0e]">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} YouTube thumbnail`}
            loading="lazy"
            className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
              featured
                ? 'opacity-95'
                : 'opacity-70 grayscale-[35%] group-hover:opacity-95 group-hover:grayscale-0'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#0c0c0c] px-6 text-center">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,20,48,0.16),transparent_65%)]" />
            <span className="font-mono-tech mb-2 text-[10px] uppercase tracking-[0.26em] text-[#dc1430]">
              {project.platform}
            </span>
            <span className="font-display text-4xl font-extrabold uppercase tracking-wide text-[#f2efe9] md:text-5xl">
              {project.title}
            </span>
            <span className="font-mono-tech mt-2 text-[10px] uppercase tracking-[0.2em] text-[#8d8a84]">
              {project.link ? 'Open Reel Preview' : 'Thumbnail Pending'}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b]/90 via-transparent to-black/25" />

        {/* Top-left number + role badge */}
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="font-mono-tech border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#f2efe9] backdrop-blur-sm">
            {project.number}
          </span>
          {featured ? (
            <span className="font-mono-tech bg-[#dc1430] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
              DOP
            </span>
          ) : (
            <span className="font-mono-tech border border-white/15 bg-black/65 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-[#c2beb6] backdrop-blur-sm">
              {project.role.includes('Assistant') ? 'ASST. CAM' : '2ND DOP'}
            </span>
          )}
        </div>

        {/* Top-right platform & aspect badge */}
        <span className="font-mono-tech absolute right-4 top-4 bg-black/65 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#d4d0c8] backdrop-blur-sm">
          {project.platform} · {project.aspect}
        </span>

        {/* Center play reveal */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span
            className={`flex items-center justify-center border bg-black/60 text-white backdrop-blur-sm transition-colors ${
              featured
                ? 'h-14 w-14 border-[#dc1430] bg-[#dc1430]/90'
                : 'h-11 w-11 border-white/40 group-hover:border-[#dc1430] group-hover:bg-[#dc1430]'
            }`}
          >
            <Play className="h-4 w-4 fill-current pl-0.5" />
          </span>
        </div>

        {/* Crimson bottom hover hairline */}
        <div className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#dc1430] transition-transform duration-500 group-hover:scale-x-100" />
      </div>

      {/* Card body */}
      <div className={`flex flex-1 flex-col justify-between ${featured ? 'p-7' : 'p-5'}`}>
        <div>
          <p
            className={`font-mono-tech text-[10px] uppercase tracking-[0.2em] ${
              featured ? 'text-[#dc1430]' : 'text-[#8d8a84]'
            }`}
          >
            {project.subCategory
              ? `${project.category} · ${project.subCategory}`
              : project.category}
          </p>
          <h3
            className={`font-display mt-1.5 font-extrabold uppercase leading-[0.94] tracking-wide transition-colors ${
              featured
                ? 'text-4xl text-[#f2efe9] group-hover:text-white md:text-5xl'
                : 'text-2xl text-[#d9d5ce] group-hover:text-white md:text-3xl'
            }`}
          >
            {project.title}
          </h3>

          <div className={`mt-4 space-y-2 ${featured ? 'text-[13px] text-[#d1cdc5]' : 'text-xs text-[#9a9791]'}`}>
            <p className="flex items-center gap-2">
              <Film
                className={`h-3.5 w-3.5 shrink-0 ${
                  featured ? 'text-[#dc1430]' : 'text-[#7c7973]'
                }`}
              />
              <span className={featured ? 'font-medium text-[#f2efe9]' : ''}>
                {project.role}
              </span>
            </p>
            {project.additionalRelease && (
              <p className="flex items-center gap-2 text-[#d9d5ce]">
                <Tv className="h-3.5 w-3.5 shrink-0 text-[#dc1430]" />
                <span>{project.additionalRelease}</span>
              </p>
            )}
          </div>
        </div>

        {/* Footer action */}
        <div
          className={`flex items-center justify-between border-t border-white/8 ${
            featured ? 'mt-7 pt-5' : 'mt-5 pt-4'
          }`}
        >
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={`font-mono-tech inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-all ${
                featured
                  ? 'bg-[#dc1430] px-4 py-2.5 text-white hover:bg-[#f21d3b]'
                  : 'text-[#c9c5bd] hover:text-[#dc1430]'
              }`}
            >
              {project.linkLabel}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6d6a65]">
              {project.linkLabel}
            </span>
          )}

          <span
            className={`flex items-center justify-center border text-[#f2efe9] transition-all ${
              featured
                ? 'h-9 w-9 border-white/20 group-hover:border-[#dc1430] group-hover:bg-[#dc1430]'
                : 'h-8 w-8 border-white/10 text-[#9a9791] group-hover:border-white/30 group-hover:text-white'
            }`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.article>
  )
}

export default function WorkSection({ onSelectProject }) {
  const [activeTab, setActiveTab] = useState('ALL')
  const [horizontalSubTab, setHorizontalSubTab] = useState('ALL')

  const handleTabChange = (tab) => {
    setActiveTab(tab)
    if (tab !== 'HORIZONTAL') {
      setHorizontalSubTab('ALL')
    }
  }

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeTab === 'ALL') return true
    if (p.category !== activeTab) return false
    if (activeTab === 'HORIZONTAL' && horizontalSubTab !== 'ALL') {
      return p.subCategory === horizontalSubTab
    }
    return true
  }).sort((a, b) => getRoleRank(a) - getRoleRank(b))

  const dopProjects = filteredProjects.filter(isLeadDop)
  const supportingProjects = filteredProjects.filter((p) => !isLeadDop(p))

  return (
    <section
      id="work"
      className="relative border-t border-white/10 bg-[#060606] pb-24 md:pb-32"
    >
      {/* Subtle cinema metadata marquee ribbon */}
      <div className="overflow-hidden border-b border-white/10 bg-[#090909] py-3.5">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {[...SHOWREEL_MARQUEE, ...SHOWREEL_MARQUEE].map((item, idx) => (
            <span
              key={idx}
              className="font-mono-tech flex items-center gap-10 text-[10px] uppercase tracking-[0.26em] text-[#8d8a84]"
            >
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#dc1430]" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 pt-20 md:px-12 md:pt-28 lg:px-16">
        {/* Section header + category tabs */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.24em] text-[#dc1430]">
              01 / Selected Filmography
            </p>
            <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight text-[#f2efe9] md:text-7xl">
              Selected Work
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Work Categories">
              {WORK_TABS.map((tab) => {
                const count =
                  tab === 'ALL'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === tab).length

                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    onClick={() => handleTabChange(tab)}
                    className={`flex items-center gap-2 border px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] transition-all ${
                      activeTab === tab
                        ? 'border-[#dc1430] bg-[#dc1430] text-white'
                        : 'border-white/12 text-[#9a9791] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <span>{tab}</span>
                    <span
                      className={`font-mono-tech text-[9px] ${
                        activeTab === tab ? 'text-white/85' : 'text-[#6c6964]'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Sub-tabs inside HORIZONTAL */}
            <AnimatePresence>
              {activeTab === 'HORIZONTAL' && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="Horizontal Categories"
                >
                  {HORIZONTAL_SUB_TABS.map((subTab) => {
                    const count =
                      subTab === 'ALL'
                        ? PROJECTS.filter((p) => p.category === 'HORIZONTAL').length
                        : PROJECTS.filter(
                            (p) => p.category === 'HORIZONTAL' && p.subCategory === subTab
                          ).length

                    return (
                      <button
                        key={subTab}
                        type="button"
                        role="tab"
                        aria-selected={horizontalSubTab === subTab}
                        onClick={() => setHorizontalSubTab(subTab)}
                        className={`flex items-center gap-1.5 border px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-all ${
                          horizontalSubTab === subTab
                            ? 'border-[#dc1430] bg-[#dc1430]/15 text-[#f2efe9]'
                            : 'border-white/10 text-[#8d8a84] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span>{subTab}</span>
                        <span className="font-mono-tech text-[9px] text-[#7c7973]">
                          ({count})
                        </span>
                      </button>
                    )
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Primary Lead DOP Showcase (larger 2-column grid) */}
        {dopProjects.length > 0 && (
          <div className="mb-16">
            <div className="mb-6 flex items-center gap-4">
              <span className="font-mono-tech flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f2efe9]">
                <span className="inline-block h-2 w-2 bg-[#dc1430]" />
                Director of Photography
              </span>
              <span className="h-px flex-1 bg-white/10" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8d8a84]">
                {dopProjects.length} {dopProjects.length === 1 ? 'Project' : 'Projects'}
              </span>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:gap-10">
              {dopProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  idx={idx}
                  featured
                  onSelectProject={onSelectProject}
                />
              ))}
            </div>
          </div>
        )}

        {/* Supporting Credits (compact 3-column grid) */}
        {supportingProjects.length > 0 && (
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8d8a84]">
                Additional Credits · 2nd DOP &amp; Camera Unit
              </span>
              <span className="h-px flex-1 bg-white/8" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6d6a65]">
                {supportingProjects.length}{' '}
                {supportingProjects.length === 1 ? 'Credit' : 'Credits'}
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {supportingProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  idx={idx}
                  featured={false}
                  onSelectProject={onSelectProject}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
