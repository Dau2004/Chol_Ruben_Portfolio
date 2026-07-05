import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const roles = [
  {
    title: 'Principal',
    org: 'Elite High School',
    period: '2019 – Present',
    location: 'Juba, South Sudan',
    description:
      'Transformed Elite High School into a centre of excellence, winning 10 trophies in a single year. Built a cohesive team, implemented strategic plans, and established the school as home of giants and trophies.',
    current: true,
  },
  {
    title: 'Chairman',
    org: 'Juba Joint Mock Examinations',
    period: '2019 – Present',
    location: 'Juba, South Sudan',
    description:
      'Chairs the body that administers mock examinations for P.8 and S.4 candidates across Eastern Equatoria, Central Equatoria, and Jonglei States — shaping educational standards at national scale.',
    current: true,
  },
  {
    title: 'Assistant Program Manager',
    org: 'Grand Debaters Association South Sudan',
    period: '2016 – 2019',
    location: 'South Sudan · Radio Miraya',
    description:
      'Spearheaded inter-school quiz competitions on Radio Miraya and facilitated friendly debates among schools, cultivating a culture of critical thinking and civic engagement.',
    current: false,
  },
  {
    title: 'Teacher & Debate Patron',
    org: 'Don Bosco Secondary School',
    period: 'Jul 2015 – Mar 2017',
    location: 'Juba, South Sudan',
    description:
      'Taught English Language and General Science. Served as Debate Patron and Focal Person for Gender-Based Violence and Child Rights — embedding values of justice into student life.',
    current: false,
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="bg-offwhite py-24 md:py-36" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
              className="font-inter font-semibold text-xs tracking-[0.22em] uppercase text-black/30 mb-4"
            >
              Professional Journey
            </motion.p>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: '100%' }}
                animate={inView ? { y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="font-inter font-black uppercase text-ink leading-none"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', letterSpacing: '-0.03em' }}
              >
                Experience
              </motion.h2>
            </div>
          </div>
        </div>

        {/* Role rows */}
        <div>
          {roles.map((role, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-12 py-10 border-t border-black/10 group"
            >
              {/* Left — meta */}
              <div>
                <p className="font-inter font-semibold text-xs tracking-widest uppercase text-black/35 mb-2">
                  {role.period}
                </p>
                <p className="font-inter text-xs text-black/35">{role.location}</p>
                {role.current && (
                  <span
                    className="inline-block mt-3 text-xs font-inter font-bold tracking-widest uppercase px-2 py-0.5 text-white"
                    style={{ background: '#B91C1C' }}
                  >
                    Current
                  </span>
                )}
              </div>

              {/* Right — content */}
              <div>
                <h3
                  className="font-inter font-black uppercase text-ink mb-1 leading-tight"
                  style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)', letterSpacing: '-0.02em' }}
                >
                  {role.title}
                </h3>
                <p
                  className="font-inter font-bold text-sm mb-4"
                  style={{ color: '#B91C1C' }}
                >
                  {role.org}
                </p>
                <p className="font-inter text-sm text-black/55 leading-relaxed max-w-2xl">
                  {role.description}
                </p>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-black/10" />
        </div>
      </div>
    </section>
  )
}
