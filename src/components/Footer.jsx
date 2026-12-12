import { Aperture, ArrowUpRight, Camera, Film, Mail } from "lucide-react";
import { SITE_CONFIG } from "../data/portfolioData";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenContact }) {
  return (
    <footer className="relative border-t border-white/10 bg-[#050505] pt-20 pb-10">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid gap-12 border-b border-white/10 pb-16 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="font-mono-tech mb-4 text-[11px] uppercase tracking-[0.24em] text-[#dc1430]">
              Bookings &amp; Collaborations
            </p>
            <h2 className="font-display text-6xl font-extrabold uppercase leading-[0.86] tracking-tight text-[#f2efe9] sm:text-7xl md:text-8xl">
              Let&apos;s Shoot
              <br />
              Something <span className="text-[#dc1430]">Timeless.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 md:col-span-4 md:items-end">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-3 bg-[#dc1430] px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white transition-all hover:bg-[#f21d3b]"
            >
              Talk To Me
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-4 text-[#9a9791]">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex h-10 w-10 items-center justify-center border border-white/12 transition-colors hover:border-[#dc1430] hover:text-white"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center border border-white/12 transition-colors hover:border-[#dc1430] hover:text-white"
                aria-label="Instagram"
              >
                <Aperture className="h-4 w-4" />
              </a>
              <a
                href="#work"
                className="flex h-10 w-10 items-center justify-center border border-white/12 transition-colors hover:border-[#dc1430] hover:text-white"
                aria-label="Showreel"
              >
                <Film className="h-4 w-4" />
              </a>
              <a
                href="#about"
                className="flex h-10 w-10 items-center justify-center border border-white/12 transition-colors hover:border-[#dc1430] hover:text-white"
                aria-label="Camera Kit"
              >
                <Camera className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="font-mono-tech flex flex-col items-start justify-between gap-4 pt-8 text-[10px] uppercase tracking-[0.2em] text-[#6d6a65] sm:flex-row sm:items-center">
          <span>
            © {CURRENT_YEAR} {SITE_CONFIG.firstName} {SITE_CONFIG.secondName}.
            All Rights Reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
