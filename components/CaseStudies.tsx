'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import CaseStudyCover from '@/components/CaseStudyCover'
import { caseStudies, categories, type Category } from '@/data/caseStudies'

const CaseStudies = () => {
  const [category, setCategory] = useState<Category>('All')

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
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="card group flex flex-col overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              <span className="relative block h-48 w-full shrink-0 overflow-hidden">
                <span className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                  <CaseStudyCover study={study} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CaseStudies
