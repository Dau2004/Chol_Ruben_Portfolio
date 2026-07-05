import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'
import PhotoModal from './PhotoModal'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const PORTRAIT = '/photos/687051342_26530150113343056_5867482063693232571_n.jpg'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showPhoto, setShowPhoto] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white border-b border-black/8 shadow-sm' : 'bg-transparent'
      }`}
    >
      {showPhoto && (
        <PhotoModal
          src={PORTRAIT}
          alt="Ustaz Chol Ruben Maken"
          onClose={() => setShowPhoto(false)}
        />
      )}

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2.5"
        >
          <button
            onClick={() => setShowPhoto(true)}
            className="flex-shrink-0 rounded-full focus:outline-none"
            aria-label="View full photo"
          >
            <img
              src={PORTRAIT}
              alt="Chol Ruben Maken"
              className="w-9 h-9 rounded-full object-cover object-top transition-opacity duration-200 hover:opacity-80"
              style={{
                border: scrolled ? '1.5px solid rgba(0,0,0,0.12)' : '1.5px solid rgba(255,255,255,0.25)',
                transition: 'border-color 0.3s, opacity 0.2s',
              }}
            />
          </button>
          <button
            onClick={() => handleNav('#hero')}
            className="font-inter font-black text-sm tracking-[0.18em] uppercase leading-none"
            style={{ color: scrolled ? '#0A0A0A' : '#ffffff' }}
          >
            Chol Ruben Maken
          </button>
        </motion.div>

        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.button
              key={link.href}
              onClick={() => handleNav(link.href)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.08 * i }}
              className="font-inter font-medium text-xs tracking-[0.14em] uppercase transition-colors duration-200"
              style={{ color: scrolled ? '#0A0A0A' : 'rgba(255,255,255,0.75)' }}
              onMouseEnter={e => e.currentTarget.style.color = '#B91C1C'}
              onMouseLeave={e => e.currentTarget.style.color = scrolled ? '#0A0A0A' : 'rgba(255,255,255,0.75)'}
            >
              {link.label}
            </motion.button>
          ))}
        </nav>

        <button
          className="md:hidden p-2 transition-colors"
          style={{ color: scrolled ? '#0A0A0A' : '#ffffff' }}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-white border-t border-black/10"
          >
            <div className="px-6 py-5 flex flex-col gap-5">
              <div className="flex items-center gap-2.5 pb-4 border-b border-black/8">
                <button onClick={() => { setMenuOpen(false); setShowPhoto(true) }} className="rounded-full focus:outline-none">
                  <img
                    src={PORTRAIT}
                    alt="Chol Ruben Maken"
                    className="w-8 h-8 rounded-full object-cover object-top hover:opacity-80 transition-opacity"
                    style={{ border: '1.5px solid rgba(0,0,0,0.12)' }}
                  />
                </button>
                <span className="font-inter font-black text-xs tracking-[0.18em] uppercase text-ink">
                  Chol Ruben Maken
                </span>
              </div>
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="font-inter font-semibold text-xs tracking-[0.14em] uppercase text-left text-ink hover:text-red-deep transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
