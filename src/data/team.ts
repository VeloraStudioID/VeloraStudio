export interface TeamLink {
  label: string
  handle: string
  url: string
}

export interface TeamMember {
  slug: string
  name: string
  role: string
  photo: string
  bio: string
  skills: string[]
  links: TeamLink[]
}

export const TEAM: TeamMember[] = [
  {
    slug: 'raka-pratama',
    name: 'Raka Pratama',
    role: 'Founder & Creative Lead',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=750&fit=crop&crop=faces',
    bio: 'Leads creative direction and product strategy at Velora Studio, helping businesses turn rough ideas into clear, durable digital products.',
    skills: ['Product Strategy', 'Creative Direction', 'UI/UX', 'Brand Systems'],
    links: [
      { label: 'Personal Website', handle: 'rakapratama.design', url: 'https://example.com' },
      { label: 'LinkedIn', handle: 'linkedin.com/in/rakapratama', url: 'https://linkedin.com' },
      { label: 'Dribbble', handle: 'dribbble.com/rakapratama', url: 'https://dribbble.com' },
    ],
  },
  {
    slug: 'nadia-putri',
    name: 'Nadia Putri',
    role: 'Operations & Strategy',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=750&fit=crop&crop=faces',
    bio: 'Coordinates discovery sessions, timelines, and client communication so every web, mobile, and desktop project ships smoothly.',
    skills: ['Project Management', 'Client Discovery', 'Scope Planning', 'QA'],
    links: [
      { label: 'LinkedIn', handle: 'linkedin.com/in/nadiaputri', url: 'https://linkedin.com' },
      { label: 'Personal Website', handle: 'nadiaputri.co', url: 'https://example.com' },
    ],
  },
  {
    slug: 'arif-wijaya',
    name: 'Arif Wijaya',
    role: 'Lead Developer',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=750&fit=crop&crop=faces',
    bio: 'Architects fast web apps, mobile experiences, and desktop software with a focus on performance, reliability, and clean code.',
    skills: ['Astro & React', 'TypeScript', 'Flutter', 'Node.js', 'Desktop Apps'],
    links: [
      { label: 'GitHub', handle: 'github.com/arifwijaya', url: 'https://github.com' },
      { label: 'LinkedIn', handle: 'linkedin.com/in/arifwijaya', url: 'https://linkedin.com' },
      { label: 'Personal Website', handle: 'arifwijaya.dev', url: 'https://example.com' },
    ],
  },
  {
    slug: 'sinta-kusuma',
    name: 'Sinta Kusuma',
    role: 'UI/UX Lead',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=750&fit=crop&crop=faces',
    bio: 'Designs clean interfaces, design systems, and interactive prototypes that feel intuitive across web, mobile, and desktop screens.',
    skills: ['Interface Design', 'Design Systems', 'Prototyping', 'Figma'],
    links: [
      { label: 'Portfolio', handle: 'sintakusuma.design', url: 'https://example.com' },
      { label: 'Dribbble', handle: 'dribbble.com/sintakusuma', url: 'https://dribbble.com' },
      { label: 'LinkedIn', handle: 'linkedin.com/in/sintakusuma', url: 'https://linkedin.com' },
    ],
  },
]
