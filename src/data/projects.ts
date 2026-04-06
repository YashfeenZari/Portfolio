export type Project = {
  id: string
  title: string
  description: string
  summary: string
  highlights: string[]
  url: string
  tags: string[]
  /** Optional screenshot under `public/` (e.g. `projects/encode-lms-thumb.png`) */
  thumb?: string
}

export const projects: Project[] = [
  {
    id: 'portfolio-v1',
    title: 'Portfolio',
    description: 'A personal portfolio crafted to present projects, skills, and resume in one cohesive experience.',
    summary: 'A personal portfolio crafted to present projects, skills, and resume in one cohesive experience.',
    highlights: [
      'Designed and developed a responsive personal portfolio with clean section-based storytelling',
      'Integrated resume viewing and download flows for recruiter-friendly navigation',
      'Applied consistent visual language with subtle gradients, accessible contrast, and smooth interactions',
      'Structured reusable React components for easier content updates and long-term scalability',
    ],
    url: '/#home',
    tags: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'],
    thumb: 'projects/portfolio-v1-thumb.png',
  },
  {
    id: 'encode-lms',
    title: 'encode LMS',
    description: 'A structured learning platform evolving into an AI-powered guided learning experience.',
    summary: 'A structured learning platform evolving into an AI-powered guided learning experience.',
    highlights: [
      'Built a modular learning management system using React with reusable components',
      'Designed a clean, distraction-free interface for better learning focus',
      'Structured content for intuitive navigation and guided user journeys',
      'Integrated an AI chatbot for personalized learning assistance',
    ],
    url: 'https://encode-lms.vercel.app',
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    thumb: 'projects/encode-lms-thumb.png',
  },
  {
    id: 'ai-notes',
    title: 'AI Notes',
    description: 'A smart note-taking experience powered by AI.',
    summary: 'A smart note-taking experience powered by AI.',
    highlights: [
      'Developed an AI-integrated notes app with dynamic UI',
      'Designed minimal interface to reduce cognitive load',
      'Implemented component-based architecture for scalability',
    ],
    url: 'https://ai-notes-umber.vercel.app',
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    thumb: 'projects/ai-notes-thumb.png',
  },
  {
    id: 'flavour-escape',
    title: 'FlavourEscape',
    description: 'A visually immersive recipe discovery platform.',
    summary: 'A visually immersive recipe discovery platform.',
    highlights: [
      'Built responsive recipe platform with clean UI',
      'Focused on typography, spacing, and visual balance',
      'Optimized user flow and mobile experience',
    ],
    url: 'https://flavour-escape.vercel.app',
    tags: ['HTML', 'CSS', 'JavaScript'],
    thumb: 'projects/flavour-escape-thumb.png',
  },
  {
    id: 'maharashtra-tourism',
    title: 'Maharashtra Tourism',
    description: 'Explore destinations through an engaging digital experience.',
    summary: 'Explore destinations through an engaging digital experience.',
    highlights: [
      'Developed responsive tourism website',
      'Designed visual hierarchy with engaging layouts',
      'Improved navigation and cross-device performance',
    ],
    url: 'https://maharashtra-tourism-dusky.vercel.app',
    tags: ['HTML', 'CSS', 'JavaScript'],
    thumb: 'projects/maharashtra-tourism-thumb.png',
  },
  {
    id: 'drum-kit',
    title: 'Drum Kit',
    description: 'Interactive music experience with real-time feedback.',
    summary: 'Interactive music experience with real-time feedback.',
    highlights: [
      'Built drum kit with keyboard and click interactions',
      'Implemented audio feedback and event handling',
      'Designed playful and intuitive UI',
    ],
    url: 'https://drum-kit-umber-iota.vercel.app',
    tags: ['HTML', 'CSS', 'JavaScript'],
    thumb: 'projects/drum-kit-thumb.png',
  },
]
