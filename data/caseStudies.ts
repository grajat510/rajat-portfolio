export const categories = ['All', 'Web Apps', 'AI Projects', 'E-Commerce', 'Creative'] as const

export type Category = (typeof categories)[number]

export interface Screenshot {
  src: string
  width: number
  height: number
  caption: string
}

export interface CaseStudy {
  /** Page address: /case-studies/<slug> */
  slug: string
  title: string
  category: Exclude<Category, 'All'>
  summary: string
  details: string
  highlights: string[]
  technologies: string[]
  /** Real screenshots, stored in public/case-studies/<slug>/. */
  gallery?: Screenshot[]
  /** Loom embed URL */
  video?: string
  /** Host must be listed in next.config.js. Without an image a gradient cover is shown. */
  image?: string
  status?: 'Completed' | 'In Progress'
  timeline?: string
  live?: string
  demo?: string
  github?: string
}

const unsplash = (id: string) => `https://images.unsplash.com/${id}?w=1200&q=80`

const desktop = (src: string, caption: string): Screenshot => ({
  src: `/case-studies/${src}`,
  width: 1440,
  height: 900,
  caption,
})

const mobile = (src: string, caption: string): Screenshot => ({
  src: `/case-studies/${src}`,
  width: 780,
  height: 1688,
  caption,
})

export const caseStudies: CaseStudy[] = [
  {
    slug: 'saltstayz',
    title: 'Saltstayz — Boutique Hotel Booking Platform',
    category: 'Web Apps',
    summary:
      'Direct booking platform for a boutique hotel chain across 8 Indian cities, with loyalty rewards and multi-channel reservations.',
    details:
      "Saltstayz is a hotel booking platform for a curated collection of premium boutique hotels — spanning the Autograph, Premier, and Select brand tiers — across Delhi, Gurgaon, Noida, Rishikesh, Mohali, Manesar, Faridabad, and Bengaluru. The site drives direct bookings with early 12 PM check-ins, the 'Beyond' loyalty program, and support for phone, WhatsApp, and email reservations alongside restaurant and banquet services.",
    highlights: [
      'Hotel search with overnight and micro-stay booking',
      'Hotel pages with photos, amenities, rooms, reviews and location',
      "'Beyond' loyalty program with member discounts and cashback",
      'Direct phone and WhatsApp contact alongside online booking',
      'Responsive layout with app-style navigation on mobile',
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    image: '/case-studies/saltstayz/home.jpg',
    gallery: [
      desktop('saltstayz/home.jpg', 'Home page with hotel search'),
      desktop('saltstayz/hotels.jpg', 'Recommended hotels with live pricing'),
      desktop('saltstayz/destinations.jpg', 'Browse by destination'),
      desktop('saltstayz/loyalty.jpg', "'Beyond' loyalty program"),
      mobile('saltstayz/mobile.jpg', 'Mobile home page'),
    ],
    live: 'https://saltstayz.com/',
  },
  {
    slug: 'mycontactboss-crm',
    title: 'MyContactBoss CRM — Proqly',
    category: 'Web Apps',
    summary:
      'Full-stack CRM with advanced contact management, lead tracking, and automated workflow capabilities.',
    details:
      'Comprehensive Customer Relationship Management system built for Proqly. Features secure authentication, automated lead management, contact tracking, and RESTful APIs. Built with Vue.js, Django, and PostgreSQL — database query optimisation delivered 40% faster load times.',
    highlights: [
      'Secure authentication and authorization system',
      'Automated lead management and contact tracking',
      'Database query optimisation for 40% faster load times',
      'RESTful APIs for data integration',
    ],
    technologies: ['Vue.js', 'Django', 'PostgreSQL', 'Python', 'JavaScript'],
    image: unsplash('photo-1460925895917-afdab827c52f'),
    status: 'Completed',
    timeline: 'Jan 2024 – Jun 2025',
    demo: 'https://www.loom.com/share/5b99fbcbb8274479a0d2e6ebddae1ec0?sid=8133ee78-62c3-4529-91b9-b7505face13d',
    video: 'https://www.loom.com/embed/5b99fbcbb8274479a0d2e6ebddae1ec0',
  },
  {
    slug: 'ivanooo',
    title: 'Ivanooo E-Commerce Platform',
    category: 'E-Commerce',
    summary:
      'Modern responsive e-commerce platform with product catalogue, cart, and seamless multi-payment checkout.',
    details:
      'Architected and developed a modern, responsive e-commerce platform for Ivanooo using Nuxt.js, including a product catalogue with advanced filtering, a shopping cart with persistent state, and seamless checkout. Achieved 95+ Lighthouse scores.',
    highlights: [
      'Dynamic product catalogue with advanced filtering and search',
      'Mobile-first responsive design',
      'Shopping cart with persistent state',
      'Checkout with multiple payment integrations',
      '95+ Lighthouse scores',
    ],
    technologies: ['Nuxt.js', 'WordPress', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    image: unsplash('photo-1556742049-0cfed4f6a45d'),
    status: 'In Progress',
    timeline: 'Jan 2025 – Present',
    live: 'https://ivanooo.com/',
  },
  {
    slug: 'ai-video-audio-suite',
    title: 'AI Video & Audio Generation Suite',
    category: 'AI Projects',
    summary:
      'Python pipeline that turns written prompts and facts into narrated videos using AI text-to-speech and stock footage.',
    details:
      'A text-to-video pipeline that reads prompts and facts from a CSV file, generates narration with AI text-to-speech models, finds matching stock footage through the Pixabay API, and assembles the finished video with captions. Built with Python, PyTorch, Bark, and MoviePy, with voice, video size, and text styling controlled from JSON config files.',
    highlights: [
      'Generates narrated videos from a spreadsheet of prompts and facts',
      'Pluggable text-to-speech models, including Bark',
      'Sources and assembles matching stock footage automatically',
      'Configurable pipeline driven by JSON config files',
    ],
    technologies: ['Python', 'PyTorch', 'Bark', 'MoviePy', 'Pixabay API'],
    image: '/case-studies/ai-video-audio-suite/1.jpg',
    gallery: [
      { src: '/case-studies/ai-video-audio-suite/1.jpg', width: 1440, height: 809, caption: 'Frame from a generated video' },
      { src: '/case-studies/ai-video-audio-suite/2.jpg', width: 1440, height: 809, caption: 'Frame from a generated video' },
    ],
    status: 'In Progress',
    timeline: '10 weeks',
    github: 'https://github.com/grajat510/ai_video_audio',
  },
  {
    slug: 'light-house',
    title: 'Light House — Yoga Retreat & Teacher Training',
    category: 'Web Apps',
    summary:
      'Booking and marketing site for a yoga retreat center in Rishikesh, showcasing programs, facilities, and WhatsApp-based inquiries.',
    details:
      "Light House is a website built for a yoga teacher training and retreat center in Rishikesh, India. It showcases the 3-day 'Arise Awake' workshop, on-site facilities like the yoga hall and mountain-view terrace, instructor profiles, and testimonials, with WhatsApp integration for direct guest inquiries and online registration.",
    highlights: [
      "Landing page for the 3-day 'Arise Awake' workshop",
      'Workshop schedule, curriculum and venue details',
      'Yoga teacher training program pages',
      'Registration and WhatsApp inquiry buttons, pinned to the screen on mobile',
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    image: '/case-studies/light-house/home.jpg',
    gallery: [
      desktop('light-house/home.jpg', 'Home page'),
      desktop('light-house/workshop.jpg', "'Arise Awake' workshop details"),
      desktop('light-house/curriculum.jpg', 'What guests will learn'),
      desktop('light-house/programs.jpg', 'Yoga teacher training programs'),
      mobile('light-house/mobile.jpg', 'Mobile home page'),
    ],
    live: 'https://arise-awake-lighthouse.novaaicodestudio.com/',
  },
  {
    slug: 'boltics',
    title: 'Boltics — Aggarwal Industries',
    category: 'Web Apps',
    summary:
      'Business website for a heat-treated agricultural implements manufacturer, showcasing products, certifications, and dealer engagement.',
    details:
      "Boltics is a corporate website built for Aggarwal Industries, a manufacturer of heat-treated cultivator shovels, seed drill shovels, and shovel bolts for Indian farmers and dealers. The site showcases the company's in-house rolling, forging, and heat-treatment processes, its full product catalog, certifications (ZED, MSME, Make in India), and provides an email-based quote system for dealer and farmer engagement. Built with Next.js and optimized imagery for fast performance.",
    highlights: [
      'Full product catalogue of shovels and bolts',
      'In-house rolling, forging and heat-treatment process pages',
      'ZED, MSME and Make in India certifications',
      'Email-based quote requests for dealers and farmers',
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
    image: '/case-studies/boltics/home.jpg',
    gallery: [
      desktop('boltics/home.jpg', 'Home page'),
      desktop('boltics/about.jpg', 'About the company'),
      desktop('boltics/manufacturing.jpg', 'Manufacturing process, step by step'),
      desktop('boltics/certifications.jpg', 'Certifications and quote form'),
      mobile('boltics/mobile.jpg', 'Mobile home page'),
    ],
    live: 'https://www.a1shovels.com/',
  },
  {
    slug: 'data-visualization-dashboard',
    title: 'Interactive Data Visualization Dashboard',
    category: 'Web Apps',
    summary:
      'Responsive analytics dashboard with interactive charts and filters for exploring a dataset of 1,000 records.',
    details:
      'Analytics dashboard for exploring a dataset of 1,000 records by topic, sector, region, PESTLE category, source, and country. A Flask API serves the data from MongoDB, and a React front end draws it as bar, pie, and line charts with Recharts, updating as filters are applied.',
    highlights: [
      'Filters for topic, sector, region, PESTLE, source and country',
      'Bar, pie and line charts that update with the filters',
      'Flask API serving data stored in MongoDB',
      'Responsive layout',
    ],
    technologies: ['React', 'Flask', 'MongoDB', 'Recharts'],
    image: '/case-studies/data-visualization-dashboard/1.jpg',
    gallery: [
      { src: '/case-studies/data-visualization-dashboard/1.jpg', width: 1012, height: 781, caption: 'Filters and intensity bar chart' },
      { src: '/case-studies/data-visualization-dashboard/2.jpg', width: 918, height: 792, caption: 'Likelihood pie chart and relevance line chart' },
      { src: '/case-studies/data-visualization-dashboard/3.jpg', width: 1017, height: 787, caption: 'Intensity filtered to gas in India' },
      { src: '/case-studies/data-visualization-dashboard/4.jpg', width: 915, height: 783, caption: 'Likelihood and relevance for gas in India' },
    ],
    status: 'Completed',
    timeline: '5 weeks',
    github: 'https://github.com/grajat510/Interactive_Visualisation_Dashboard',
  },
  {
    slug: 'fastapi-backend',
    title: 'FastAPI GitHub Repository API',
    category: 'Web Apps',
    summary:
      'REST API that fetches repository details from GitHub and stores them in MongoDB.',
    details:
      'A FastAPI service that connects to the GitHub API to look up repository details, saves them to a MongoDB collection, and returns the saved records through a REST endpoint. Errors from GitHub are passed back with the matching HTTP status, and FastAPI provides interactive Swagger documentation.',
    highlights: [
      'Fetch details of any public GitHub repository',
      'Save repository details to MongoDB',
      'List all saved repositories',
      'Interactive Swagger API documentation',
    ],
    technologies: ['FastAPI', 'Python', 'MongoDB', 'GitHub API'],
    image: unsplash('photo-1576091160399-112ba8d25d1d'),
    status: 'Completed',
    timeline: '4 weeks',
    github: 'https://github.com/grajat510/FastAPI_Project',
  },
  {
    slug: 'gericht-restaurant',
    title: 'Gericht Restaurant Experience',
    category: 'Creative',
    summary:
      'Elegant restaurant website with a dark, premium visual design and responsive layout.',
    details:
      'A restaurant website with a dark, gold-accented design, covering the full visit from hero and story to menu, chef, awards, photo gallery, and contact details. Built with React components and custom CSS, with responsive layouts for desktop and mobile.',
    highlights: [
      'Full-screen hero and brand-led visual design',
      'Food and drinks menu section',
      'Chef story, awards and photo gallery',
      'Embedded video intro',
    ],
    technologies: ['React', 'JavaScript', 'CSS3'],
    image: '/case-studies/gericht-restaurant/home.jpg',
    gallery: [
      desktop('gericht-restaurant/home.jpg', 'Home page'),
      desktop('gericht-restaurant/about.jpg', 'About section'),
      desktop('gericht-restaurant/menu.jpg', 'Menu section'),
      desktop('gericht-restaurant/gallery.jpg', 'Photo gallery'),
      mobile('gericht-restaurant/mobile.jpg', 'Mobile home page'),
    ],
    status: 'Completed',
    timeline: '3 weeks',
    github: 'https://github.com/grajat510/gericht-restaurant',
  },
]
