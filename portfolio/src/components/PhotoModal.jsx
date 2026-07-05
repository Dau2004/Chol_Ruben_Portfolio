import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiX } from 'react-icons/hi'

export default function PhotoModal({ src, alt, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-6"
        style={{ background: 'rgba(0,0,0,0.92)' }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.88, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={src}
            alt={alt}
            className="max-h-[88vh] max-w-[90vw] object-contain shadow-2xl"
            style={{ borderRadius: 2 }}
          />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute -top-4 -right-4 w-9 h-9 flex items-center justify-center text-white transition-colors duration-200"
            style={{ background: '#B91C1C' }}
            onMouseEnter={e => e.currentTarget.style.background = '#991B1B'}
            onMouseLeave={e => e.currentTarget.style.background = '#B91C1C'}
          >
            <HiX size={16} />
          </button>

          {/* Caption */}
          <p className="absolute -bottom-8 left-0 right-0 text-center font-inter text-xs tracking-widest uppercase text-white/35">
            {alt}
          </p>
        </motion.div>

        {/* Hint */}
        <p className="absolute bottom-6 left-1/2 -translate-x-1/2 font-inter text-[10px] tracking-[0.2em] uppercase text-white/20">
          Click anywhere or press Esc to close
        </p>
      </motion.div>
    </AnimatePresence>
  )
}
