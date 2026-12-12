import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Film, Play, Tv, X } from 'lucide-react'

export default function ScreeningModal({ project, onClose, onInquire }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-lg md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-4xl border border-white/12 bg-[#080808] shadow-2xl"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 md:px-7">
              <div className="font-mono-tech flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#9a9791]">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#dc1430] animate-rec-pulse" />
                <span>PROJECT {project.number}</span>
                <span className="hidden text-white/25 sm:inline">|</span>
                <span className="hidden text-[#f2efe9] sm:inline">{project.category}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project modal"
                className="flex h-8 w-8 items-center justify-center border border-white/12 text-[#9a9791] transition-colors hover:border-[#dc1430] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Widescreen frame */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              {project.image ? (
                <img
                  src={project.image}
                  alt={`${project.title} thumbnail`}
                  className="h-full w-full object-cover opacity-90"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#0c0c0c] px-6 text-center">
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,20,48,0.14),transparent_65%)]" />
                  <p className="font-mono-tech mb-2 text-[11px] uppercase tracking-[0.26em] text-[#dc1430]">
                    {project.platform}
                  </p>
                  <p className="font-display text-5xl font-extrabold uppercase tracking-wide text-[#f2efe9]">
                    {project.title}
                  </p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25" />

              {/* Viewfinder corners */}
              <div className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l border-t border-white/40" />
              <div className="pointer-events-none absolute right-5 top-5 h-5 w-5 border-r border-t border-white/40" />
              <div className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b border-l border-white/40" />
              <div className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b border-r border-white/40" />

              <div className="absolute inset-0 flex items-center justify-center">
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 border border-white/25 bg-black/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm transition-all hover:border-[#dc1430] hover:bg-[#dc1430]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    Watch on {project.platform}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onInquire}
                    className="group flex items-center gap-3 border border-white/25 bg-black/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm transition-all hover:border-[#dc1430] hover:bg-[#dc1430]"
                  >
                    Request Private Link
                  </button>
                )}
              </div>

              <div className="font-mono-tech absolute bottom-4 left-6 right-6 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/75">
                <span>FORMAT: {project.aspect}</span>
                <span>PLATFORM: {project.platform}</span>
              </div>
            </div>

            {/* Project details */}
            <div className="grid gap-8 p-6 md:grid-cols-12 md:p-8">
              <div className="md:col-span-7">
                <p className="font-mono-tech mb-2 text-[11px] uppercase tracking-[0.2em] text-[#dc1430]">
                  {project.category}
                </p>
                <h3 className="font-display text-4xl font-extrabold uppercase leading-[0.9] text-[#f2efe9] md:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#b8b4ad]">
                  {project.synopsis}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-5 md:col-span-5 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                <div className="space-y-3 text-xs">
                  <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-2.5">
                    <span className="font-mono-tech flex shrink-0 items-center gap-2 uppercase tracking-[0.16em] text-[#7c7973]">
                      <Film className="h-3.5 w-3.5 text-[#dc1430]" /> Role
                    </span>
                    <span className="text-right text-[#f2efe9]">{project.role}</span>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-2.5">
                    <span className="font-mono-tech flex shrink-0 items-center gap-2 uppercase tracking-[0.16em] text-[#7c7973]">
                      <Tv className="h-3.5 w-3.5 text-[#dc1430]" /> Platform
                    </span>
                    <span className="text-right text-[#f2efe9]">{project.platform}</span>
                  </div>
                  {project.additionalRelease && (
                    <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-2.5">
                      <span className="font-mono-tech shrink-0 uppercase tracking-[0.16em] text-[#7c7973]">
                        Release
                      </span>
                      <span className="text-right text-[#f2efe9]">
                        {project.additionalRelease}
                      </span>
                    </div>
                  )}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#dc1430] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#f21d3b]"
                  >
                    {project.linkLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
