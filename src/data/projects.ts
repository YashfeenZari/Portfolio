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
    description: 'Developed a responsive portfolio application to present projects, skills, and resume content in a single recruiter-focused experience.',
    summary: 'Developed a responsive portfolio application to present projects, skills, and resume content in a single recruiter-focused experience.',
    highlights: [
      'Built reusable React components to manage project, skills, and profile sections with consistent structure',
      'Implemented resume view and download flows to improve recruiter access to key documents',
      'Optimized typography, spacing, and contrast for readability across desktop and mobile devices',
      'Integrated motion interactions and section transitions while maintaining accessibility-focused navigation',
    ],
    url: 'https://portfolio-phi-five-ao3r2tbobt.vercel.app/',
    tags: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'],
    thumb: 'projects/portfolio-v1-thumb.png',
  },
  {
    id: 'encode-lms',
    title: 'Encode LMS',
    description: 'Developed a modular learning management platform to deliver structured course navigation and guided learning workflows.',
    summary: 'Developed a modular learning management platform to deliver structured course navigation and guided learning workflows.',
    highlights: [
      'Built reusable React modules for lessons, navigation, and course progression management',
      'Designed distraction-free screens to improve learner focus and content completion flow',
      'Structured information architecture to simplify topic discovery and guided user journeys',
      'Integrated an AI chatbot layer to provide contextual learning assistance',
    ],
    url: 'https://encode-lms.vercel.app',
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    thumb: 'projects/encode-lms-thumb.png',
  },
  {
    id: 'ai-notes',
    title: 'AI Notes',
    description: 'Developed an AI-enabled notes application for structured capture, retrieval, and organization of user notes.',
    summary: 'Developed an AI-enabled notes application for structured capture, retrieval, and organization of user notes.',
    highlights: [
      'Implemented an AI-assisted note workflow with responsive React-based UI components',
      'Designed a minimal interface to reduce cognitive load during note creation and review',
      'Structured component architecture to support maintainability and feature scalability',
    ],
    url: 'https://ai-notes-umber.vercel.app',
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    thumb: 'projects/ai-notes-thumb.png',
  },
  {
    id: 'flavour-escape',
    title: 'FlavourEscape',
    description: 'Developed a responsive recipe discovery web application to help users browse and explore cuisine content efficiently.',
    summary: 'Developed a responsive recipe discovery web application to help users browse and explore cuisine content efficiently.',
    highlights: [
      'Built a responsive frontend with structured recipe layouts across mobile and desktop breakpoints',
      'Implemented clean navigation and category-focused content grouping for faster discovery',
      'Optimized typography, spacing, and visual hierarchy to improve readability and browsing flow',
    ],
    url: 'https://flavour-escape.vercel.app',
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    thumb: 'projects/flavour-escape-thumb.png',
  },
  {
    id: 'maharashtra-tourism',
    title: 'Maharashtra Tourism',
    description: 'Developed a tourism information website to present regional destinations through structured, user-friendly page flows.',
    summary: 'Developed a tourism information website to present regional destinations through structured, user-friendly page flows.',
    highlights: [
      'Built responsive destination pages with consistent section structure for content clarity',
      'Designed visual hierarchy to highlight key travel information and location context',
      'Improved navigation patterns and cross-device usability for smoother user journeys',
    ],
    url: 'https://maharashtra-tourism-dusky.vercel.app',
    tags: ['HTML', 'CSS', 'JavaScript'],
    thumb: 'projects/maharashtra-tourism-thumb.png',
  },
  {
    id: 'drum-kit',
    title: 'Drum Kit',
    description: 'Developed an interactive browser-based drum simulator with real-time keyboard and click-triggered audio feedback.',
    summary: 'Developed an interactive browser-based drum simulator with real-time keyboard and click-triggered audio feedback.',
    highlights: [
      'Implemented keyboard and mouse event handling to trigger instrument sounds in real time',
      'Built interactive controls with immediate audio response for improved user engagement',
      'Designed a lightweight interface focused on clear interaction mapping and usability',
    ],
    url: 'https://drum-kit-umber-iota.vercel.app',
    tags: ['HTML', 'CSS', 'JavaScript'],
    thumb: 'projects/drum-kit-thumb.png',
  },
]
