import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: '10+', label: 'Years of Leadership' },
  { value: '10', label: 'Trophies This Year' },
  { value: '3', label: 'Degrees Earned' },
  { value: '3', label: 'States Served' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="bg-white py-24 md:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="font-inter font-semibold text-xs tracking-[0.22em] uppercase text-black/40 mb-10"
        >
          About Me
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left — text */}
          <div>
            <div className="overflow-hidden mb-10">
              <motion.h2
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="font-inter font-black uppercase leading-none text-ink"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', letterSpacing: '-0.03em' }}
              >
                Ustaz<br />Chol Ruben
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-inter text-base leading-relaxed text-black/60 mb-5 max-w-lg"
            >
              A nation builder and Principal of Elite High School who has consistently demonstrated
              strong leadership and effective management skills — fostering academic excellence and
              institutional growth across South Sudan for over 10 years.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="font-inter text-base leading-relaxed text-black/60 mb-10 max-w-lg"
            >
              Since his appointment as Principal in 2019, his commitment, passion, and love for
              talent development have made Elite High School the centre of excellence — earning
              10 trophies in a single year across all competitions.
            </motion.p>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.44 }}
              className="grid grid-cols-2 gap-px bg-black/10 border border-black/10"
            >
              {stats.map((s) => (
                <div key={s.label} className="bg-white p-5">
                  <p
                    className="font-inter font-black text-ink leading-none mb-1"
                    style={{ fontSize: '2rem', letterSpacing: '-0.03em' }}
                  >
                    {s.value}
                  </p>
                  <p className="font-inter text-xs text-black/40 tracking-widest uppercase">{s.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-8"
            >
              <button
                onClick={() => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' })}
                className="font-inter font-bold text-xs tracking-[0.18em] uppercase px-8 py-4 text-white transition-all duration-200 hover:bg-red-muted active:scale-95"
                style={{ background: '#B91C1C' }}
              >
                View Experience
              </button>
            </motion.div>
          </div>

          {/* Right — Polaroid photo */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Stacked polaroid shadow */}
              <div
                className="absolute inset-0 bg-black/10"
                style={{ transform: 'rotate(4deg) translate(8px, 8px)', borderRadius: 2 }}
              />
              {/* Main polaroid */}
              <div
                className="relative bg-white shadow-2xl"
                style={{
                  padding: '14px 14px 60px 14px',
                  transform: 'rotate(-2.5deg)',
                  maxWidth: 380,
                }}
              >
                <img
                  src="/photos/512608751_9962288090555853_4123659407029484145_n.jpg"
                  alt="Chol Ruben Maken at Elite High School"
                  className="w-full object-cover object-center"
                  style={{ height: 420, display: 'block' }}
                />
                {/* Handwritten label */}
                <p
                  className="absolute bottom-3 left-0 right-0 text-center font-caveat text-ink"
                  style={{ fontSize: '1.6rem' }}
                >
                  Principal
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
