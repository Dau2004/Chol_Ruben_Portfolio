import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi'

const photos = [
  { src: '/photos/687051342_26530150113343056_5867482063693232571_n.jpg', caption: 'Professional Portrait', tall: true },
  { src: '/photos/710742314_26861843613507036_1151365963050594301_n.jpg', caption: 'Addressing students at a school event' },
  { src: '/photos/514345303_24122253980799360_602832277200662596_n.jpg', caption: 'At a formal conference in Juba' },
  { src: '/photos/512608751_9962288090555853_4123659407029484145_n.jpg', caption: 'At his desk — Elite High School', tall: true },
  { src: '/photos/658973777_1376951787781364_4495961946297632221_n.jpg', caption: 'Promoting literary culture' },
  { src: '/photos/524370675_23976959308662162_8868583932239445909_n.jpg', caption: 'Leading a school ceremony' },
  { src: '/photos/565345148_24692980197060066_8711659712241988851_n.jpg', caption: 'Community engagement' },
  { src: '/photos/490825568_9407406969377304_4594724215436146616_n.jpg', caption: 'Radio Miraya media appearance' },
]

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [lightbox, setLightbox] = useState(null)

  const open = (i) => setLightbox(i)
  const close = () => setLightbox(null)
  const prev = () => setLightbox((i) => (i - 1 + photos.length) % photos.length)
  const next = () => setLightbox((i) => (i + 1) % photos.length)

  return (
    <section id="gallery" className="bg-ink py-24 md:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="font-inter font-semibold text-xs tracking-[0.22em] uppercase text-white/30 mb-4"
            >
              Moments in Service
            </motion.p>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="font-inter font-black uppercase text-white leading-none"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', letterSpacing: '-0.03em' }}
              >
                Gallery
              </motion.h2>
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="font-inter text-white/35 text-sm max-w-xs leading-relaxed md:text-right"
          >
            A visual journey through dedication, leadership, and service to South Sudan's future.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 auto-rows-[200px]">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              onClick={() => open(i)}
              className={`relative overflow-hidden cursor-pointer group ${photo.tall ? 'row-span-2' : ''}`}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-ink/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="font-inter text-white text-xs font-medium">{photo.caption}</p>
              </div>
              {/* Red corner accent on hover */}
              <div
                className="absolute top-0 left-0 w-0 h-1 group-hover:w-full transition-all duration-300"
                style={{ background: '#B91C1C' }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-ink/96"
            onClick={close}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full"
            >
              <img
                src={photos[lightbox].src}
                alt={photos[lightbox].caption}
                className="w-full max-h-[80vh] object-contain"
              />
              <p className="font-inter text-white/50 text-xs tracking-widest uppercase text-center mt-4">
                {photos[lightbox].caption}
              </p>
              {[
                { onClick: close, Icon: HiX, pos: 'absolute -top-4 -right-4' },
                { onClick: prev, Icon: HiChevronLeft, pos: 'absolute left-2 top-1/2 -translate-y-1/2' },
                { onClick: next, Icon: HiChevronRight, pos: 'absolute right-2 top-1/2 -translate-y-1/2' },
              ].map(({ onClick, Icon, pos }, i) => (
                <button
                  key={i}
                  onClick={onClick}
                  className={`${pos} w-10 h-10 bg-white/10 hover:bg-red-deep text-white flex items-center justify-center transition-colors duration-200`}
                  style={{ '--hover-bg': '#B91C1C' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#B91C1C'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                >
                  <Icon size={18} />
                </button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
