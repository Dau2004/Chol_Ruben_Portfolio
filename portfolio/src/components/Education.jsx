import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const timeline = [
  {
    year: '2022–2024',
    institution: 'University of Juba',
    location: 'Juba, South Sudan',
    degree: "Master's — Natural Resource Management",
    detail: 'Pinnacle of his academic journey.',
    highlight: true,
  },
  {
    year: '2013–2016',
    institution: 'University of Juba',
    location: 'Juba, South Sudan',
    degree: 'BSc (Hons) Biochemistry',
    detail: 'College of Applied and Industrial Science.',
    highlight: true,
  },
  {
    year: '2016–2018',
    institution: 'Biblical Studies Institute',
    location: 'South Sudan',
    degree: 'BSc Biblical Studies & Community Development',
    detail: 'Community Development Outreach programme.',
  },
  {
    year: '2007–2010',
    institution: 'Nyangilia Secondary School',
    location: 'Uganda',
    degree: 'Uganda Certificate of Education',
    detail: 'Sat for the Uganda Certificate of Education (UCE).',
  },
  {
    year: '2000–2006',
    institution: 'Face Foundation & Pamikong Primary School',
    location: 'Lobone, Magwi & Kitgum, Uganda',
    degree: 'Primary Certificate',
    detail: 'Completed Primary Leaving Examinations in 2006.',
  },
]

export default function Education() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" className="bg-ink py-24 md:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="font-inter font-semibold text-xs tracking-[0.22em] uppercase text-white/30 mb-4"
            >
              Academic Journey
            </motion.p>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="font-inter font-black uppercase text-white leading-none"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', letterSpacing: '-0.03em' }}
              >
                Education
              </motion.h2>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-0">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="grid md:grid-cols-[160px_1fr] gap-6 md:gap-12 py-8 border-t border-white/10 group"
            >
              {/* Year */}
              <div className="flex md:flex-col items-center md:items-start gap-4 md:gap-2">
                <span
                  className="font-inter font-black text-sm tabular-nums"
                  style={{ color: item.highlight ? '#B91C1C' : 'rgba(255,255,255,0.25)' }}
                >
                  {item.year}
                </span>
                {item.highlight && (
                  <span className="inline-block text-xs font-inter font-bold tracking-widest uppercase px-2 py-0.5 text-white" style={{ background: '#B91C1C' }}>
                    Key
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <h3 className="font-inter font-bold text-white text-lg leading-snug mb-1">
                    {item.institution}
                  </h3>
                  <p className="font-inter text-sm font-semibold mb-1" style={{ color: '#B91C1C' }}>
                    {item.degree}
                  </p>
                  <p className="font-inter text-white/40 text-sm">{item.location} · {item.detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
          {/* Final border */}
          <div className="border-t border-white/10" />
        </div>
      </div>
    </section>
  )
}
