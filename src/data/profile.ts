/** Curated for the site — not a 1:1 copy of your resume. Edit freely. */
export const profile = {
  name: 'Yashfeen Makbul Zari',
  role: 'Software engineer · Web',
  /** Small caps line above first name (hero left) */
  heroLeftKicker: 'Clear interfaces · Solid engineering',
  /** One line under the name */
  headline: 'Building clear, reliable interfaces and full-stack web experiences.',
  /** Short professional intro (2–3 sentences) */
  about: [
    'I create visually engaging and user-friendly digital experiences, combining graphic design, UI/UX thinking, and frontend development. I enjoy turning ideas into clean, aesthetic, and functional interfaces.',
  ],
  location: 'Mumbai, India',
  email: 'techyashfeen@gmail.com',
  phone: '+91 9664736875',
  links: {
    linkedin: 'https://www.linkedin.com/in/yashfeen-zari-6b6b1722b',
    github: 'https://github.com/yashfeenzari',
  },
  /** Skills marquee cards — titles + items shown in UI */
  skillGroups: [
    {
      id: 'design-ui',
      icon: '🎨',
      kicker: 'Product & interface',
      title: 'UI / UX & design',
      description:
        'From structure to polish — flows, screens, and visuals that stay clear as products grow.',
      items: [
        'User flows & wireframes',
        'UI design & high-fidelity mockups',
        'Prototyping & developer handoff',
        'Typography, color & layout systems',
        'Responsive & mobile-first layouts',
      ],
    },
    {
      id: 'tools',
      icon: '🛠️',
      kicker: 'Design workflow',
      title: 'Creative toolkit',
      description:
        'Industry-standard tools for visuals, layouts, and assets.',
      items: ['Figma — UI & prototypes', 'Adobe Photoshop', 'Adobe Illustrator'],
    },
    {
      id: 'frontend',
      icon: '💻',
      kicker: 'In the browser',
      title: 'Frontend development',
      description:
        'Semantic markup, modern CSS, and component-driven interfaces.',
      items: ['Semantic HTML5 & modern CSS', 'JavaScript (ES6+)', 'React — components & hooks'],
    },
    {
      id: 'development',
      icon: '⚙️',
      kicker: 'When the stack needs more',
      title: 'Backend & delivery',
      description:
        'APIs, data, and shipping alongside the UI when projects need a full stack.',
      items: ['Node.js', 'MongoDB', 'REST APIs', 'Git — version control & collaboration'],
    },
  ],
  education: [
    {
      degree: 'B.E., Computer Engineering',
      school: 'Rizvi College of Engineering',
      location: 'Mumbai, Bandra',
      period: 'Jun 2021 – May 2024',
      detail: 'CGPA 9.39',
    },
    {
      degree: 'HSC (Higher Secondary)',
      school: 'Asadullah Khan English High School & Junior College',
      location: 'Mumbai, Thane',
      period: 'Jun 2019 – Jul 2020',
      detail: '81.23%',
    },
    {
      degree: 'SSC (Secondary)',
      school: 'Asadullah Khan English High School & Junior College',
      location: 'Mumbai, Thane',
      period: 'Jun 2018 – Jun 2019',
      detail: '92.60%',
    },
  ],
} as const
