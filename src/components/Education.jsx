import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, School } from 'lucide-react'
import { educationTimeline } from '../data/education.js'

export default function Education() {
  return (
    <section id="education" className="py-24 px-5 sm:px-8">
      <div className="max-w-content mx-auto">
        <p className="section-label mb-3">Education</p>
        <h2 className="section-title mb-3">Education Journey</h2>
        <p className="text-muted dark:text-muted-dark max-w-2xl mb-12">
          My academic journey in science, technology, and software engineering.
        </p>

        <div className="relative pl-8 sm:pl-10">
          {/* vertical line */}
          <div className="absolute left-[11px] sm:left-[13px] top-2 bottom-2 w-px bg-black/10 dark:bg-white/10" />

          <div className="flex flex-col gap-8">
            {educationTimeline.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative"
              >
                {/* node */}
                <span
                  className={`absolute -left-8 sm:-left-10 top-1 h-6 w-6 rounded-full flex items-center justify-center ${
                    edu.current
                      ? 'bg-accent-dark text-[#061015]'
                      : 'bg-surface dark:bg-surface-dark border border-black/10 dark:border-white/10 text-accent dark:text-accent-dark'
                  }`}
                >
                  {edu.current ? <GraduationCap size={13} /> : <School size={12} />}
                </span>

                <div
                  className={`card p-6 ${
                    edu.current ? 'border-accent-dark/40 ring-1 ring-accent-dark/10' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="section-label !text-[11px]">{edu.level}</span>
                    {edu.current && (
                      <span className="tag !text-accent dark:!text-accent-dark !border-accent-dark/40">
                        {edu.status}
                      </span>
                    )}
                  </div>

                  <h3 className="font-semibold text-lg text-ink dark:text-ink-dark mb-1">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-muted dark:text-muted-dark mb-3">
                    {edu.major ? `${edu.program} · Major in ${edu.major}` : edu.program}
                    {edu.location ? ` · ${edu.location}` : ''}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <span className="tag">{edu.duration}</span>
                    <span className="tag !text-accent dark:!text-accent-dark">{edu.result}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
