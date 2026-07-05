import { useState } from 'react'
import { motion } from 'framer-motion'
import PhotoModal from './PhotoModal'

const HERO_PHOTO = '/photos/687051342_26530150113343056_5867482063693232571_n.jpg'

export default function Hero() {
  const [showPhoto, setShowPhoto] = useState(false)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-ink"
    >
      {showPhoto && (
        <PhotoModal
          src={HERO_PHOTO}
          alt="Ustaz Chol Ruben Maken"
          onClose={() => setShowPhoto(false)}
        />
      )}

      {/* Full-bleed background photo — clickable to view full */}
      <button
        className="absolute inset-0 w-full h-full group focus:outline-none"
        onClick={() => setShowPhoto(true)}
        aria-label="View full portrait photo"
      >
        <img
          src={HERO_PHOTO}
          alt=""
          className="w-full h-full object-cover object-top opacity-30 transition-opacity duration-500 group-hover:opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/50 to-ink" />

      </button>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-6 md:px-10 pt-32 pb-20 pointer-events-none">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-inter font-semibold text-xs tracking-[0.22em] uppercase text-white/50 mb-6"
        >
          Nation Builder · Juba, South Sudan
        </motion.p>

        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-inter font-black uppercase text-white leading-none"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)', letterSpacing: '-0.03em' }}
          >
            Ustaz Chol
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="font-inter font-black uppercase leading-none"
            style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)', letterSpacing: '-0.03em', color: '#B91C1C' }}
          >
            Ruben Maken
          </motion.h1>
        </div>

        {/* Buttons — restored pointer-events */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pointer-events-auto"
        >
          <button
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-inter font-bold text-xs tracking-[0.18em] uppercase px-8 py-4 text-white transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ background: '#B91C1C' }}
          >
            Discover His Story
          </button>
          <button
            onClick={() => document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-inter font-semibold text-xs tracking-[0.18em] uppercase text-white/60 border-b border-white/30 pb-0.5 hover:text-white hover:border-white transition-colors duration-200"
          >
            View Gallery →
          </button>
        </motion.div>
      </div>

      {/* Bottom stat strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.7 }}
        className="relative z-10 border-t border-white/10 pointer-events-none"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 grid grid-cols-3 gap-6">
          {[
            { val: '10+', label: 'Years Leading' },
            { val: '2019', label: 'Became Principal' },
            { val: '10', label: 'Trophies This Year' },
          ].map((s) => (
            <div key={s.label}>
              <p className="font-inter font-black text-white text-2xl sm:text-3xl leading-none" style={{ letterSpacing: '-0.03em' }}>
                {s.val}
              </p>
              <p className="font-inter text-white/40 text-xs tracking-widest uppercase mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
