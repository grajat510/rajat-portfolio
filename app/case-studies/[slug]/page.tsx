import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, ExternalLink, Github, Video } from 'lucide-react'
import CaseStudyCover from '@/components/CaseStudyCover'
import { caseStudies } from '@/data/caseStudies'

interface Props {
  params: { slug: string }
}

export const dynamicParams = false

export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }))

export function generateMetadata({ params }: Props) {
  const study = caseStudies.find(({ slug }) => slug === params.slug)
  return study ? { title: `${study.title} | Rajat Gupta`, description: study.summary } : {}
}

export default function CaseStudyPage({ params }: Props) {
  const index = caseStudies.findIndex(({ slug }) => slug === params.slug)
  if (index === -1) notFound()

  const study = caseStudies[index]
  const next = caseStudies[(index + 1) % caseStudies.length]
  const screenshots = study.gallery ?? []
  const wide = screenshots.filter(({ width, height }) => width >= height)
  const tall = screenshots.filter(({ width, height }) => width < height)
  const links = [
    { href: study.live, label: 'Live Site', Icon: ExternalLink },
    { href: study.demo, label: 'Watch Demo', Icon: Video },
    { href: study.github, label: 'GitHub', Icon: Github },
  ].filter(({ href }) => href)

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-lg">
        <div className="section-container flex h-16 items-center justify-between gap-4">
          <Link href="/" className="text-xl font-bold text-primary-700 sm:text-2xl">
            Rajat&apos;s Portfolio
          </Link>
          <Link
            href="/#case-studies"
            className="inline-flex items-center gap-2 text-sm font-medium text-secondary-700 hover:text-primary-700"
          >
            <ArrowLeft className="h-4 w-4" />
            All case studies
          </Link>
        </div>
      </header>

      <main className="section-container py-12">
        <p className="mb-2 text-sm font-medium text-primary-700">{study.category}</p>
        <h1 className="mb-4 max-w-4xl text-3xl font-bold text-secondary-800 md:text-5xl">{study.title}</h1>
        <p className="mb-6 max-w-3xl text-lg text-secondary-600">{study.summary}</p>

        <div className="mb-10 flex flex-wrap items-center gap-3 text-sm font-medium text-secondary-600">
          {links.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-700 px-4 py-2 text-white transition-colors duration-200 hover:bg-primary-800"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          ))}
          {study.timeline && (
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {study.timeline}
            </span>
          )}
          {study.status && (
            <span
              className={`rounded-full px-3 py-1 ${
                study.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
              }`}
            >
              {study.status}
            </span>
          )}
        </div>

        {/* With screenshots, the gallery below already opens with the cover image. */}
        {screenshots.length === 0 && (
          <div className="relative mb-12 h-64 overflow-hidden rounded-xl shadow-lg md:h-[28rem]">
            <CaseStudyCover study={study} sizes="(min-width: 1280px) 1216px, 100vw" priority />
          </div>
        )}

        {wide.length > 0 && (
          <a
            href={wide[0].src}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-12 block overflow-hidden rounded-xl bg-white shadow-lg"
          >
            <Image
              src={wide[0].src}
              width={wide[0].width}
              height={wide[0].height}
              alt={`${study.title}: ${wide[0].caption}`}
              sizes="(min-width: 1280px) 1216px, 100vw"
              priority
              className="max-h-[48rem] w-full object-contain"
            />
          </a>
        )}

        <div className="mb-16 grid gap-10 lg:grid-cols-3">
          <section className="lg:col-span-2">
            <h2 className="mb-4 text-2xl font-bold text-secondary-800">Overview</h2>
            <p className="mb-8 leading-relaxed text-secondary-700">{study.details}</p>
            <h2 className="mb-4 text-2xl font-bold text-secondary-800">Key features</h2>
            <ul className="space-y-3">
              {study.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-secondary-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="mb-4 text-2xl font-bold text-secondary-800">Technologies</h2>
            <div className="flex flex-wrap">
              {study.technologies.map((tech) => (
                <span key={tech} className="skill-tag">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {study.video && (
          <section className="mb-16">
            <h2 className="mb-6 text-2xl font-bold text-secondary-800">Video walkthrough</h2>
            <iframe
              src={study.video}
              title={`${study.title} video walkthrough`}
              loading="lazy"
              allowFullScreen
              className="aspect-[4/3] w-full max-w-4xl rounded-xl border-0 shadow-lg"
            />
          </section>
        )}

        {screenshots.length > 1 && (
          <section className="mb-16">
            <h2 className="mb-6 text-2xl font-bold text-secondary-800">Screenshots</h2>
            <div className="grid items-start gap-8 md:grid-cols-2">
              {[...wide.slice(1), ...tall].map((shot) => (
                <figure key={shot.src}>
                  <a
                    href={shot.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block overflow-hidden rounded-xl bg-white shadow-lg transition-shadow hover:shadow-xl ${
                      shot.width < shot.height ? 'mx-auto max-w-[16rem]' : ''
                    }`}
                  >
                    <Image
                      src={shot.src}
                      width={shot.width}
                      height={shot.height}
                      alt={`${study.title}: ${shot.caption}`}
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="h-auto w-full"
                    />
                  </a>
                  <figcaption className="mt-3 text-center text-sm text-secondary-600">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <Link
          href={`/case-studies/${next.slug}`}
          className="card group flex items-center justify-between gap-4 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
        >
          <span>
            <span className="block text-sm text-secondary-600">Next case study</span>
            <span className="text-lg font-semibold text-secondary-800">{next.title}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-primary-700 transition-transform group-hover:translate-x-1" />
        </Link>
      </main>
    </>
  )
}
