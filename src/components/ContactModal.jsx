import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, MessageCircle, Send, X } from 'lucide-react'

const WHATSAPP_NUMBER = '919284763388'
const WHATSAPP_DISPLAY = '+91 92847 63388'
const EMAIL_ADDRESS = 'shubhpawar414@gmail.com'

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  const buildMessageText = () => {
    const lines = [
      `Hi Shubham,`,
      '',
      formData.subject ? `Subject: ${formData.subject}` : null,
      `Name: ${formData.name}`,
      formData.email ? `Email: ${formData.email}` : null,
      '',
      formData.message,
    ].filter((line) => line !== null)

    return lines.join('\n')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const encoded = encodeURIComponent(buildMessageText())
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const gmailComposeUrl = () => {
    const subject = encodeURIComponent(
      formData.subject || `Portfolio Inquiry — ${formData.name || 'New Project'}`
    )
    const body = encodeURIComponent(buildMessageText())
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}&su=${subject}&body=${body}`
  }

  const handleResetAndClose = () => {
    setSent(false)
    setFormData({ name: '', email: '', subject: '', message: '' })
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
        >
          <motion.div
            className="relative w-full max-w-2xl overflow-hidden border border-white/15 bg-[#0b0b0b] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Compose Title Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#121212] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center bg-[#dc1430] text-white">
                  <MessageCircle className="h-3.5 w-3.5" />
                </span>
                <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-[#f2efe9]">
                  New Message
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono-tech hidden items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#8d8a84] sm:flex">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#dc1430] animate-rec-pulse" />
                  WhatsApp Direct
                </span>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  aria-label="Close message composer"
                  className="flex h-8 w-8 items-center justify-center border border-white/10 text-[#9a9791] transition-colors hover:border-[#dc1430] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-6 py-16 text-center md:px-10"
              >
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center bg-[#dc1430] text-white">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-display text-4xl font-extrabold uppercase tracking-wide text-[#f2efe9]">
                  WhatsApp Opened
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#9a9791]">
                  Your message is ready to send to{' '}
                  <span className="text-[#f2efe9]">{WHATSAPP_DISPLAY}</span>. Just hit send in WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-8 bg-[#dc1430] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#f21d3b]"
                >
                  Back to Portfolio
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col">
                {/* TO row */}
                <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3">
                  <span className="font-mono-tech w-16 shrink-0 text-[11px] uppercase tracking-[0.16em] text-[#7c7973]">
                    To
                  </span>
                  <span className="inline-flex items-center gap-2 border border-[#dc1430]/35 bg-[#dc1430]/10 px-2.5 py-1 font-mono-tech text-[11px] text-[#f2efe9]">
                    {WHATSAPP_DISPLAY}
                  </span>
                </div>

                {/* FROM row */}
                <div className="grid border-b border-white/10 sm:grid-cols-2 sm:divide-x sm:divide-white/10">
                  <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3 sm:border-b-0">
                    <label
                      htmlFor="wa-from-name"
                      className="font-mono-tech w-16 shrink-0 text-[11px] uppercase tracking-[0.16em] text-[#7c7973]"
                    >
                      From
                    </label>
                    <input
                      id="wa-from-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-transparent text-sm text-[#f2efe9] placeholder-[#55534e] outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-3 px-5 py-3">
                    <label
                      htmlFor="wa-from-email"
                      className="font-mono-tech w-16 shrink-0 text-[11px] uppercase tracking-[0.16em] text-[#7c7973] sm:w-auto"
                    >
                      Email
                    </label>
                    <input
                      id="wa-from-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@studio.com (optional)"
                      className="w-full bg-transparent text-sm text-[#f2efe9] placeholder-[#55534e] outline-none"
                    />
                  </div>
                </div>

                {/* SUBJECT row */}
                <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3">
                  <label
                    htmlFor="wa-subject"
                    className="font-mono-tech w-16 shrink-0 text-[11px] uppercase tracking-[0.16em] text-[#7c7973]"
                  >
                    Subject
                  </label>
                  <input
                    id="wa-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Project inquiry — Shoot dates / location"
                    className="w-full bg-transparent text-sm font-medium text-[#f2efe9] placeholder-[#55534e] outline-none"
                  />
                </div>

                {/* MESSAGE body */}
                <div className="px-5 py-4">
                  <textarea
                    rows={7}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message here — share the story tone, timeline, location, or reference links..."
                    className="w-full resize-none bg-transparent text-sm leading-relaxed text-[#f2efe9] placeholder-[#55534e] outline-none"
                  />
                </div>

                {/* Bottom compose toolbar */}
                <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 bg-[#101010] px-5 py-4 sm:flex-row sm:items-center">
                  <a
                    href={gmailComposeUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#7c7973] transition-colors hover:text-[#f2efe9]"
                  >
                    Or send via Gmail ↗
                  </a>

                  <div className="flex w-full items-center gap-3 sm:w-auto">
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="border border-white/12 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#9a9791] transition-colors hover:border-white/30 hover:text-white"
                    >
                      Discard
                    </button>
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 bg-[#dc1430] px-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-all hover:bg-[#f21d3b] sm:flex-initial"
                    >
                      Send on WhatsApp
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
