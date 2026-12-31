export const categories = ['All', 'Web Apps', 'AI Projects', 'E-Commerce', 'Creative'] as const

export type Category = (typeof categories)[number]

export interface CaseStudy {
  title: string
  category: Exclude<Category, 'All'>
  summary: string
  details: string
  technologies: string[]
  /** Host must be listed in next.config.js. Without an image a gradient cover is shown. */
  image?: string
  status?: 'Completed' | 'In Progress'
  timeline?: string
  live?: string
  demo?: string
  github?: string
}

const unsplash = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=80`

export const caseStudies: CaseStudy[] = [
  {
    title: 'Saltstayz — Boutique Hotel Booking Platform',
    category: 'Web Apps',
    summary:
      'Direct booking platform for a boutique hotel chain across 8 Indian cities, with loyalty rewards and multi-channel reservations.',
    details:
      "Saltstayz is a hotel booking platform for a curated collection of premium boutique hotels — spanning the Autograph, Premier, and Select brand tiers — across Delhi, Gurgaon, Noida, Rishikesh, Mohali, Manesar, Faridabad, and Bengaluru. The site drives direct bookings with early 12 PM check-ins, the 'Beyond' loyalty program, and support for phone, WhatsApp, and email reservations alongside restaurant and banquet services.",
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    image: unsplash('photo-1566073771259-6a8506099945'),
    live: 'https://saltstayz.com/',
  },
  {
    title: 'MyContactBoss CRM — Proqly',
    category: 'Web Apps',
    summary:
      'Full-stack CRM with advanced contact management, lead tracking, and automated workflow capabilities.',
    details:
      'Comprehensive Customer Relationship Management system built for Proqly. Features secure authentication, automated lead management, contact tracking, and RESTful APIs. Built with Vue.js, Django, and PostgreSQL — database query optimisation delivered 40% faster load times.',
    technologies: ['Vue.js', 'Django', 'PostgreSQL', 'Python', 'JavaScript'],
    image: unsplash('photo-1460925895917-afdab827c52f'),
    status: 'Completed',
    timeline: 'Jan 2024 – Jun 2025',
    demo: 'https://www.loom.com/share/5b99fbcbb8274479a0d2e6ebddae1ec0?sid=8133ee78-62c3-4529-91b9-b7505face13d',
  },
  {
    title: 'Ivanooo E-Commerce Platform',
    category: 'E-Commerce',
    summary:
      'Modern responsive e-commerce platform with product catalogue, cart, and seamless multi-payment checkout.',
    details:
      'Architected and developed a modern, responsive e-commerce platform for Ivanooo using Nuxt.js, including a product catalogue with advanced filtering, a shopping cart with persistent state, and seamless checkout. Achieved 95+ Lighthouse scores.',
    technologies: ['Nuxt.js', 'WordPress', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    image: unsplash('photo-1556742049-0cfed4f6a45d'),
    status: 'In Progress',
    timeline: 'Jan 2025 – Present',
    live: 'https://ivanooo.com/',
  },
  {
    title: 'AI Video & Audio Processing Suite',
    category: 'AI Projects',
    summary:
      'Deep learning multimedia platform for automated video analysis, speech recognition, and audio enhancement.',
    details:
      'Multimedia processing platform leveraging deep learning for automated video analysis, speech recognition, and audio enhancement with real-time capabilities. Built with Python, OpenCV, FFmpeg, PyTorch, and MoviePy. Supports batch processing and live streaming pipelines.',
    technologies: ['Python', 'OpenCV', 'FFmpeg', 'PyTorch', 'MoviePy'],
    image: unsplash('photo-1574375927938-d5a98e8ffe85'),
    status: 'In Progress',
    timeline: '10 weeks',
    github: 'https://github.com/grajat510/ai_video_audio',
  },
  {
    title: 'Light House — Yoga Retreat & Teacher Training',
    category: 'Web Apps',
    summary:
      'Booking and marketing site for a yoga retreat center in Rishikesh, showcasing programs, facilities, and WhatsApp-based inquiries.',
    details:
      "Light House is a website built for a yoga teacher training and retreat center in Rishikesh, India. It showcases the 3-day 'Arise Awake' workshop, on-site facilities like the yoga hall and mountain-view terrace, instructor profiles, and testimonials, with WhatsApp integration for direct guest inquiries and online registration.",
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    image: 'https://arise-awake-lighthouse.novaaicodestudio.com/hero-v2.jpg',
    live: 'https://arise-awake-lighthouse.novaaicodestudio.com/',
  },
  {
    title: 'Boltics — Aggarwal Industries',
    category: 'Web Apps',
    summary:
      'Business website for a heat-treated agricultural implements manufacturer, showcasing products, certifications, and dealer engagement.',
    details:
      "Boltics is a corporate website built for Aggarwal Industries, a manufacturer of heat-treated cultivator shovels, seed drill shovels, and shovel bolts for Indian farmers and dealers. The site showcases the company's in-house rolling, forging, and heat-treatment processes, its full product catalog, certifications (ZED, MSME, Make in India), and provides an email-based quote system for dealer and farmer engagement. Built with Next.js and optimized imagery for fast performance.",
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    // boltics.novaaicodestudio.com had no DNS record in Dec 2026. Once it is back, add its
    // host to next.config.js and restore:
    // image: 'https://boltics.novaaicodestudio.com/images/hero-poster.jpeg',
    // live: 'https://boltics.novaaicodestudio.com/',
  },
  {
    title: 'Interactive Data Visualization Dashboard',
    category: 'Web Apps',
    summary:
      'Fully responsive analytics dashboard with dynamic charts, real-time filtering, and interactive data exploration.',
    details:
      'Fully responsive analytics dashboard providing comprehensive insights from massive datasets with dynamic charts, real-time filtering, and interactive data exploration. Built with React, Flask, MongoDB, D3.js, and Chart.js. Handles millions of data points with smooth 60fps interactions.',
    technologies: ['React', 'Flask', 'MongoDB', 'D3.js', 'Chart.js'],
    image: unsplash('photo-1555066931-4365d14bab8c'),
    status: 'Completed',
    timeline: '5 weeks',
    github: 'https://github.com/grajat510/Interactive_Visualisation_Dashboard',
  },
  {
    title: 'FastAPI Enterprise Backend',
    category: 'Web Apps',
    summary:
      'High-performance RESTful API with advanced query optimisation, JWT auth, and scalable microservices architecture.',
    details:
      'High-performance RESTful API service with advanced query optimisation, secure JWT authentication, and scalable microservices architecture for enterprise applications. Built with FastAPI, PostgreSQL, Docker, and Redis for sub-10ms response times under heavy load.',
    technologies: ['FastAPI', 'PostgreSQL', 'JWT', 'Docker', 'Redis'],
    image: unsplash('photo-1576091160399-112ba8d25d1d'),
    status: 'Completed',
    timeline: '4 weeks',
    github: 'https://github.com/grajat510/FastAPI_Project',
  },
  {
    title: 'Gericht Restaurant Experience',
    category: 'Creative',
    summary:
      'Elegant restaurant website with immersive UI/UX design and modern web technologies for premium dining.',
    details:
      'Elegant and sophisticated restaurant website featuring immersive UI/UX design, responsive layouts, and modern web technologies for a premium dining establishment. Built with React, TypeScript, SCSS, and Framer Motion — delivering smooth animations and a high-end brand experience.',
    technologies: ['React', 'TypeScript', 'SCSS', 'Framer Motion'],
    image: unsplash('photo-1517248135467-4c7edcad34c4'),
    status: 'Completed',
    timeline: '3 weeks',
    github: 'https://github.com/grajat510/gericht-restaurant',
  },
]
