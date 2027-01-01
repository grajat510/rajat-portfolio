import Image from 'next/image'
import type { CaseStudy } from '@/data/caseStudies'

interface Props {
  study: CaseStudy
  sizes: string
  priority?: boolean
}

/** Fills its parent, which must be positioned. */
const CaseStudyCover = ({ study, sizes, priority }: Props) =>
  study.image ? (
    <Image src={study.image} alt="" fill sizes={sizes} priority={priority} className="object-cover object-top" />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-600 to-secondary-800 px-6 text-center text-2xl font-bold text-white">
      {study.title.split(' — ')[0]}
    </div>
  )

export default CaseStudyCover
