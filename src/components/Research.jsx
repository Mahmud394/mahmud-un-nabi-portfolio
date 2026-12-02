import React from 'react'
import { motion } from 'framer-motion'
import { FlaskConical, HelpCircle, Target } from 'lucide-react'
import { theses, researchInterests } from '../data/research.js'

function FeaturedThesis({ item, idx }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      className="relative rounded-2xl border border-accent-dark/30 bg-surface dark:bg-surface-dark overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-[3px] bg-accent-dark" />
      <div className="p-7 sm:p-9">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-dark/10 px-3 py-1 text-xs font-semibold tracking-wide text-accent dark:text-accent-dark">
            <FlaskConical size={14} /> {item.status.toUpperCase()}
          </span>
          <span className="tag">{item.category}</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-ink-dark leading-snug mb-1">
          {item.title}
        </h3>
        <p className="text-accent dark:text-accent-dark font-medium mb-5">{item.subtitle}</p>

        <p className="text-muted dark:text-muted-dark leading-relaxed mb-6">{item.overview}</p>

        <div className="grid sm:grid-cols-2 gap-5 mb-6">
          <div className="flex gap-3">
            <HelpCircle size={18} className="text-accent dark:text-accent-dark shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-ink dark:text-ink-dark mb-1">
                Main research question
              </p>
              <p className="text-sm text-muted dark:text-muted-dark leading-relaxed">
                {item.mainQuestion}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Target size={18} className="text-accent dark:text-accent-dark shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-ink dark:text-ink-dark mb-1">
                Research goal
              </p>
              <p className="text-sm text-muted dark:text-muted-dark leading-relaxed">
                {item.goal}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm font-semibold text-ink dark:text-ink-dark mb-2">Research focus</p>
          <ul className="grid sm:grid-cols-2 gap-2">
            {item.focus.map((f) => (
              <li
                key={f}
                className="text-sm text-muted dark:text-muted-dark flex items-start gap-2"
              >
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-dark shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {item.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Research() {
  return (
    <section id="research" className="py-24 px-5 sm:px-8">
      <div className="max-w-content mx-auto">
        <p className="section-label mb-3">Featured Research</p>
        <h2 className="section-title mb-3">Ongoing theses &amp; research interests</h2>
        <p className="text-muted dark:text-muted-dark max-w-2xl mb-10">
          A dedicated look at my ongoing undergraduate thesis work, alongside the broader
          research areas I&apos;m exploring.
        </p>

        <div className="flex flex-col gap-8 mb-10">
          {theses.map((item, idx) => (
            <FeaturedThesis key={item.id} item={item} idx={idx} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="card p-6"
        >
          <p className="text-sm font-medium text-ink dark:text-ink-dark mb-3">
            Research interests
          </p>
          <div className="flex flex-wrap gap-2">
            {researchInterests.map((r) => (
              <span key={r} className="tag">
                {r}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
