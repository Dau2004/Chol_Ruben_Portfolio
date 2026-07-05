import { useState } from 'react'
import { HiMail, HiLocationMarker } from 'react-icons/hi'
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa'
import PhotoModal from './PhotoModal'

const socialIcons = [
  { icon: FaFacebook,  href: 'https://www.facebook.com/chol.ruben.maken', label: 'Facebook'  },
  { icon: FaInstagram, href: 'https://www.instagram.com/cholrubenmaken',   label: 'Instagram' },
  { icon: FaLinkedin,  href: 'https://www.linkedin.com/in/cholrubenmaken', label: 'LinkedIn'  },
  { icon: HiMail,      href: 'mailto:cholruben@gmail.com',                  label: 'Email'     },
]

const navLinks = [
  { label: 'About',      href: '#about'      },
  { label: 'Education',  href: '#education'  },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery',    href: '#gallery'    },
  { label: 'Contact',    href: '#contact'    },
]

const moreLinks = [
  'Elite High School',
  'Juba Joint Mock Exams',
  'Grand Debaters Assoc.',
  'Don Bosco Secondary School',
]

const scroll = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

const PORTRAIT = '/photos/687051342_26530150113343056_5867482063693232571_n.jpg'

export default function Footer() {
  const [showPhoto, setShowPhoto] = useState(false)

  return (
    <footer id="contact" style={{ background: '#0A0A0A' }}>
      {showPhoto && (
        <PhotoModal
          src={PORTRAIT}
          alt="Ustaz Chol Ruben Maken"
          onClose={() => setShowPhoto(false)}
        />
      )}

      {/* ── MAIN GRID ── */}
      <div
        className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-14"
        style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12 md:gap-8">

          {/* ── COL 1: Brand ── */}
          <div className="flex flex-col gap-5">
            {/* Avatar + Name */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowPhoto(true)}
                className="flex-shrink-0 rounded-full transition-all duration-200 focus:outline-none"
                style={{ padding: 0 }}
                title="View full photo"
                onMouseEnter={e => e.currentTarget.querySelector('img').style.borderColor = '#B91C1C'}
                onMouseLeave={e => e.currentTarget.querySelector('img').style.borderColor = 'rgba(255,255,255,0.15)'}
              >
                <img
                  src={PORTRAIT}
                  alt="Chol Ruben Maken"
                  className="w-11 h-11 rounded-full object-cover object-top cursor-pointer"
                  style={{ border: '1.5px solid rgba(255,255,255,0.15)', transition: 'border-color 0.2s' }}
                />
              </button>
              <div>
                <p className="font-inter font-bold text-sm text-white leading-tight">
                  Chol Ruben{' '}
                  <span style={{ color: '#B91C1C' }}>Maken</span>
                </p>
                <p className="font-inter text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>
                  Principal · Educator · Leader
                </p>
              </div>
            </div>

            {/* Bio */}
            <p className="font-inter text-xs leading-relaxed max-w-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Shaping the next generation of South Sudan's leaders through
              education, discipline, and a relentless belief in human potential.
            </p>

            {/* Social icon buttons */}
            <div className="flex items-center gap-2">
              {socialIcons.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center transition-all duration-200"
                  style={{
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.5)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#B91C1C'
                    e.currentTarget.style.color = '#ffffff'
                    e.currentTarget.style.background = 'rgba(185,28,28,0.1)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
                    e.currentTarget.style.background = ''
                  }}
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>

            {/* Location */}
            <div className="flex items-center gap-1.5">
              <HiLocationMarker size={11} style={{ color: '#B91C1C' }} />
              <span className="font-inter text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
                Juba, South Sudan
              </span>
            </div>
          </div>

          {/* ── COL 2: Navigation ── */}
          <div>
            <p
              className="font-inter font-semibold text-[10px] tracking-[0.2em] uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              Navigation
            </p>
            <ul className="space-y-3.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scroll(link.href)}
                    className="font-inter text-sm transition-colors duration-200"
                    style={{ color: 'rgba(255,255,255,0.55)' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#ffffff'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* ── COL 3: Institutions ── */}
          <div>
            <p
              className="font-inter font-semibold text-[10px] tracking-[0.2em] uppercase mb-5"
              style={{ color: 'rgba(255,255,255,0.3)' }}
            >
              Institutions
            </p>
            <ul className="space-y-3.5">
              {moreLinks.map((label) => (
                <li key={label}>
                  <span
                    className="font-inter text-sm"
                    style={{ color: 'rgba(255,255,255,0.55)' }}
                  >
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div
        className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
        style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
      >
        <p className="font-inter text-[11px]" style={{ color: 'rgba(255,255,255,0.25)' }}>
          © {new Date().getFullYear()} Chol Ruben Maken. All rights reserved.
        </p>
        <p className="font-inter text-[11px]" style={{ color: 'rgba(255,255,255,0.25)' }}>
          Built by{' '}
          <a
            href="https://choldaniel.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200"
            style={{ color: 'rgba(255,255,255,0.45)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
            onMouseEnter={e => e.currentTarget.style.color = '#ffffff'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}
          >
            Chol Daniel
          </a>
          {' · '}React · Vite · Tailwind CSS
        </p>
      </div>

    </footer>
  )
}
