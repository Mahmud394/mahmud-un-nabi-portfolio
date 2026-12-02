import React, { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, Layers, Info } from 'lucide-react'
import { projects, categories } from '../data/projects.js'

function ProjectCard({ project, idx }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, delay: idx * 0.04 }}
      className="card p-6 flex flex-col"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="h-10 w-10 rounded-xl bg-accent-dark/10 flex items-center justify-center text-accent dark:text-accent-dark">
          <Layers size={18} />
        </div>
        <span className="tag">{project.tag}</span>
      </div>

      <h3 className="font-semibold text-lg text-ink dark:text-ink-dark mb-2">
        {project.title}
      </h3>
      <p className="text-sm text-muted dark:text-muted-dark leading-relaxed mb-4">
        {project.description}
      </p>

      {project.stats && project.stats.length > 0 && (
        <div className="grid grid-cols-2 gap-2 mb-4">
          {project.stats.map((s) => (
            <div
              key={s}
              className="rounded-lg border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] px-3 py-2 text-xs text-muted dark:text-muted-dark"
            >
              {s}
            </div>
          ))}
        </div>
      )}

      {project.features.length > 0 && (
        <ul className="text-sm text-muted dark:text-muted-dark space-y-1.5 mb-4 list-disc list-inside">
          {project.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}

      {project.note && (
        <div className="flex gap-2 mb-4 text-xs text-muted dark:text-muted-dark bg-accent-dark/5 border border-accent-dark/20 rounded-lg px-3 py-2">
          <Info size={14} className="shrink-0 mt-0.5 text-accent dark:text-accent-dark" />
          <span>{project.note}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2 mb-5 mt-auto">
        {project.tech.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-black/10 dark:border-white/10">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink dark:text-ink-dark hover:text-accent-dark transition-colors"
          >
            <Github size={16} /> View on GitHub
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted/50 dark:text-muted-dark/50 cursor-not-allowed">
            <Github size={16} /> Repository not public
          </span>
        )}

        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink dark:text-ink-dark hover:text-accent-dark transition-colors"
          >
            <ExternalLink size={16} /> Live Demo
          </a>
        ) : null}
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [active, setActive] = useState('all')

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active]
  )

  const tabs = [
    { id: 'all', label: 'All Projects' },
    ...categories.map((c) => ({ id: c.id, label: c.label })),
  ]

  return (
    <section id="projects" className="py-24 px-5 sm:px-8">
      <div className="max-w-content mx-auto">
        <p className="section-label mb-3">Projects</p>
        <h2 className="section-title mb-3">Selected Projects</h2>
        <p className="text-muted dark:text-muted-dark max-w-2xl mb-8">
          Work spanning full stack development, machine learning &amp; deep learning
          experimentation, and academic research. Where a repository isn&apos;t public yet, the
          button is disabled rather than linking anywhere fake.
        </p>

        <div className="flex flex-wrap gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium border transition-colors ${
                active === tab.id
                  ? 'bg-accent-dark text-[#061015] border-accent-dark'
                  : 'border-black/10 dark:border-white/10 text-muted dark:text-muted-dark hover:border-accent-dark hover:text-accent-dark'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, idx) => (
              <ProjectCard key={p.id} project={p} idx={idx} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
