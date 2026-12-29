export type ProjectResult = {
  value: string
  label: string
}

export type Project = {
  slug: string
  title: string
  summary: string
  description: string
  background: string
  solution?: string
  industry: string
  duration: string
  tags: string[]
  year: string
  client: string
  role: string
  url: string
  tone: string
  image: string
  gallery?: string[]
  results: ProjectResult[]
  quote: {
    text: string
    author: string
    title: string
  }
}

export const PROJECT_TAGS = [
  'All',
  'Web App',
  'UI/UX',
  'Product Design',
  'Company Profile',
  'E-Commerce',
  'Mobile App',
] as const

export const PROJECTS: Project[] = [
  {
    slug: 'dapur-sari',
    title: 'Dapur Sari',
    summary: 'Catering company profile with seasonal menus and fast inquiry flows.',
    description:
      'A clean multi-page website designed to present catering packages, seasonal menus, and direct inquiry flows for corporate and family events.',
    background:
      'Dapur Sari previously relied only on chat messages to share menus and pricing. We structured a calm, scannable web experience so prospective clients can compare packages and request quotes in under a minute.',
    industry: 'Food & Catering',
    duration: '3 weeks',
    tags: ['Company Profile', 'UI/UX'],
    year: '2026',
    client: 'Dapur Sari Catering',
    role: 'Design & Development',
    url: 'https://example.com/project-1',
    tone: 'bg-neutral-100 text-neutral-600',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=900&h=600&fit=crop',
    results: [
      { value: '+45%', label: 'increase in qualified catering inquiries' },
      { value: '2x', label: 'faster menu browsing on mobile' },
      { value: '1.1s', label: 'average page load speed' },
      { value: '98', label: 'Lighthouse performance score' },
    ],
    quote: {
      text: 'The process was super clear from day one. Our new catering site looks sharp on mobile and inquiries started coming in the very first week.',
      author: 'Rina Sari',
      title: 'Founder of Dapur Sari',
    },
  },
  {
    slug: 'klinik-sehat',
    title: 'Klinik Sehat',
    summary: 'Clinic schedule and patient appointment portal built for mobile clarity.',
    description:
      'Focused on clarity and fast mobile access so patients can check doctor schedules, service locations, and contact details without friction.',
    background:
      'Patients often called the front desk just to ask about doctor hours. We designed a structured schedule view and clear clinic directory that works effortlessly on any phone.',
    industry: 'Healthcare',
    duration: '4 weeks',
    tags: ['Web App', 'UI/UX'],
    year: '2026',
    client: 'Klinik Sehat',
    role: 'Product Design & Frontend',
    url: 'https://example.com/project-2',
    tone: 'bg-neutral-200 text-neutral-700',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&h=600&fit=crop',
    results: [
      { value: '-40%', label: 'reduction in repetitive schedule calls' },
      { value: '+55%', label: 'more mobile schedule lookups' },
      { value: '3 clicks', label: 'to reach appointment details' },
      { value: '99', label: 'accessibility score' },
    ],
    quote: {
      text: 'Patients can finally check doctor schedules without calling the front desk. Fast delivery, clean layout, and zero unnecessary clutter.',
      author: 'Dr. Hendra Putra',
      title: 'Director of Klinik Sehat',
    },
  },
  {
    slug: 'toko-rumah-kita',
    title: 'Toko Rumah Kita',
    summary: 'Modern furniture catalog with categorized collections and WhatsApp checkout.',
    description:
      'An editorial product showcase featuring categorized collections, clean product previews, and streamlined ordering prompts via WhatsApp.',
    background:
      'With hundreds of SKUs scattered across social posts, shoppers struggled to browse options. We built an organized catalog with clear categories and one-tap inquiry links.',
    industry: 'Home & Living',
    duration: '4 weeks',
    tags: ['E-Commerce', 'Product Design'],
    year: '2026',
    client: 'Rumah Kita Living',
    role: 'UI/UX & Development',
    url: 'https://example.com/project-3',
    tone: 'bg-neutral-900 text-neutral-300',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&h=600&fit=crop',
    results: [
      { value: '+60%', label: 'increase in catalog product views' },
      { value: '-30%', label: 'drop in pre-order back-and-forth' },
      { value: '2.1x', label: 'growth in WhatsApp order starts' },
      { value: '96', label: 'performance score' },
    ],
    quote: {
      text: 'They turned our scattered product catalog into an effortless storefront. Communication was quick and every revision landed right on mark.',
      author: 'Bima Pratama',
      title: 'Owner of Toko Rumah Kita',
    },
  },
  {
    slug: 'finly-dashboard',
    title: 'Finly Dashboard',
    summary: 'Financial reporting web app for tracking cashflow and invoices.',
    description:
      'A lightweight dashboard interface helping small business owners monitor monthly revenue, pending invoices, and expense trends in one view.',
    background:
      'Spreadsheets made weekly reporting slow and error-prone. We redesigned the core dashboard around concise KPI cards, clean tables, and clear status badges.',
    industry: 'Fintech / SaaS',
    duration: '5 weeks',
    tags: ['Web App', 'Product Design'],
    year: '2026',
    client: 'Finly Studio',
    role: 'Product Design & React',
    url: 'https://example.com/project-4',
    tone: 'bg-neutral-800 text-neutral-300',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=600&fit=crop',
    results: [
      { value: '3x', label: 'faster weekly cashflow checks' },
      { value: '-25%', label: 'onboarding drop-off rate' },
      { value: '92%', label: 'user satisfaction score' },
      { value: '4 wks', label: 'from wireframe to prototype' },
    ],
    quote: {
      text: 'Everything our team needed to track cashflow is finally in one calm, readable interface.',
      author: 'Dimas Arya',
      title: 'Product Lead at Finly',
    },
  },
  {
    slug: 'habit-loop',
    title: 'Habit Loop',
    summary: 'Minimal habit tracker mobile interface built for daily consistency.',
    description:
      'Designed around distraction-free daily check-ins, streak visualization, and calm typography so users stay focused on their routines.',
    background:
      'Most habit apps overwhelm users with gamification noise. Habit Loop strips the experience down to one clean daily list and motivating progress feedback.',
    industry: 'Productivity',
    duration: '3 weeks',
    tags: ['Mobile App', 'UI/UX'],
    year: '2026',
    client: 'Internal Concept',
    role: 'UI/UX Design',
    url: 'https://example.com/project-5',
    tone: 'bg-neutral-100 text-neutral-600',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&h=600&fit=crop',
    results: [
      { value: '+40%', label: 'daily check-in completion in testing' },
      { value: '2.3x', label: 'better first-week retention' },
      { value: '12', label: 'reusable mobile screen templates' },
      { value: '100%', label: 'WCAG AA contrast compliant' },
    ],
    quote: {
      text: 'Calm, intentional, and genuinely pleasant to use every morning.',
      author: 'Sinta Kusuma',
      title: 'UI/UX Lead, Velora Studio',
    },
  },
  {
    slug: 'velora-system',
    title: 'Velora Design System',
    summary: 'Reusable monochrome UI kit and component documentation for fast launches.',
    description:
      'A scalable system of typography scales, spacing tokens, buttons, forms, and layout patterns built for consistent cross-product execution.',
    background:
      'To keep every client project consistent and fast to ship, we codified our typography, spacing, and interactive patterns into a single reusable system.',
    industry: 'Design Systems',
    duration: '2 weeks',
    tags: ['Product Design', 'UI/UX'],
    year: '2026',
    client: 'Velora Studio',
    role: 'System Architecture',
    url: 'https://example.com/project-6',
    tone: 'bg-neutral-200 text-neutral-700',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=900&h=600&fit=crop',
    results: [
      { value: '2x', label: 'faster UI handoff & build time' },
      { value: '24+', label: 'documented core components' },
      { value: '100%', label: 'responsive across breakpoints' },
      { value: '0', label: 'redundant CSS bloat' },
    ],
    quote: {
      text: 'Having a shared system lets us focus more energy on each client’s actual business story.',
      author: 'Arif Wijaya',
      title: 'Lead Developer, Velora Studio',
    },
  },
]
