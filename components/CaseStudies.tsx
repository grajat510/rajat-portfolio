'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar, ExternalLink, Github, Video, X } from 'lucide-react'
import { caseStudies, categories, type CaseStudy, type Category } from '@/data/caseStudies'

const Cover = ({ study, sizes }: { study: CaseStudy; sizes: string }) =>
  study.image ? (
    <Image src={study.image} alt="" fill sizes={sizes} className="object-cover" />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-600 to-secondary-800 px-6 text-center text-2xl font-bold text-white">
      {study.title.split(' — ')[0]}
    </div>
  )

const CaseStudies = () => {
  const [category, setCategory] = useState<Category>('All')
  const [selected, setSelected] = useState<CaseStudy | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  // The native dialog handles Escape, focus trapping and returning focus to the card.
  useEffect(() => {
    if (!selected) return
    dialogRef.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected])

  const close = () => dialogRef.current?.close()

  const visible = caseStudies.filter((study) => category === 'All' || study.category === category)

  return (
    <section id="case-studies" className="py-20 bg-secondary-50 scroll-mt-16">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="section-title !mb-3">Case Studies</h2>
          <p className="text-secondary-600 mb-8">
            Client and personal projects. Select any card for the full case study.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors duration-200 ${
                  category === name
                    ? 'bg-primary-700 border-primary-700 text-white'
                    : 'bg-white border-secondary-200 text-secondary-600 hover:border-primary-400 hover:text-primary-700'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((study) => (
            <button
              key={study.title}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSelected(study)}
              className="card group flex flex-col overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              <span className="relative block h-48 w-full shrink-0 overflow-hidden">
                <span className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  <Cover study={study} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                </span>
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-xs font-semibold text-secondary-700">
                  {study.category}
                </span>
              </span>
              <span className="flex flex-1 flex-col p-6">
                <span className="text-lg font-semibold text-secondary-800 mb-2">{study.title}</span>
                <span className="text-secondary-600 mb-4">{study.summary}</span>
                <span className="flex flex-wrap gap-2 mb-4">
                  {study.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-secondary-100 text-secondary-700 rounded text-sm">
                      {tech}
                    </span>
                  ))}
                </span>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary-700">
                  View case study
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <dialog
          ref={dialogRef}
          aria-labelledby="case-study-title"
          onClose={() => setSelected(null)}
          onClick={(event) => event.target === event.currentTarget && close()}
          className="w-[calc(100%-2rem)] max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-0 text-secondary-900 shadow-2xl backdrop:bg-black/60"
        >
          <div className="relative h-48 sm:h-64">
            <Cover study={selected} sizes="(min-width: 672px) 672px, 100vw" />
            <button
              type="button"
              onClick={close}
              aria-label="Close case study"
              className="absolute top-4 right-4 rounded-full bg-white/90 p-2 text-secondary-700 hover:bg-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6">
            <p className="text-sm font-medium text-primary-700 mb-1">{selected.category}</p>
            <h3 id="case-study-title" className="text-2xl font-bold text-secondary-800 mb-3">
              {selected.title}
            </h3>

            {(selected.timeline || selected.status) && (
              <div className="flex flex-wrap items-center gap-3 mb-4 text-sm font-medium text-secondary-600">
                {selected.timeline && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {selected.timeline}
                  </span>
                )}
                {selected.status && (
                  <span
                    className={`px-3 py-1 rounded-full ${
                      selected.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {selected.status}
                  </span>
                )}
              </div>
            )}

            <p className="text-secondary-700 leading-relaxed mb-5">{selected.details}</p>

            <div className="flex flex-wrap mb-4">
              {selected.technologies.map((tech) => (
                <span key={tech} className="skill-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                { href: selected.demo, label: 'Watch Demo', Icon: Video },
                { href: selected.live, label: 'Live Site', Icon: ExternalLink },
                { href: selected.github, label: 'GitHub', Icon: Github },
              ].map(
                ({ href, label, Icon }) =>
                  href && (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary-700 text-white rounded-lg hover:bg-primary-800 transition-colors duration-200 text-sm font-medium"
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </a>
                  )
              )}
            </div>
          </div>
        </dialog>
      )}
    </section>
  )
}

export default CaseStudies
