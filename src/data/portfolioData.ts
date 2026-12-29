export type SkillItem = {
  name: string
  category: 'Core Programming' | 'Data & AI' | 'Web Development' | 'Tools & Workflow'
  note: string
  accent: '#ff2e63' | '#00d4ff' | '#a855f7'
}

export type ProjectItem = {
  id: string
  index: string
  title: string
  category: string
  summary: string
  description: string
  highlights: string[]
  tech: string[]
  githubUrl?: string
  liveUrl?: string
  accent: 'crimson' | 'blue' | 'violet' | 'multi'
  motif: 'travel' | 'game' | 'robotics' | 'portfolio'
}

export type CertificationSlot = {
  title: string
  issuer: string
  date?: string
  credentialId?: string
  imageUrl?: string
  credentialUrl?: string
  status: 'added' | 'placeholder'
}

/**
 * Edit this single file to update your email, profile photo,
 * certifications, or project links anytime.
 */
export const PROFILE = {
  fullName: 'RAMA CHANDRA VARMA',
  firstName: 'Rama Chandra',
  lastName: 'Varma',
  initials: 'RCV',
  degreeLine: 'B.Tech 2nd Year | Data Science Student',
  roles: ['Aspiring Data Scientist', 'Python Developer', 'AI Enthusiast'],
  headline: 'Turning Data Into Intelligence.',
  subtitle:
    'Exploring Data Science, Artificial Intelligence, Machine Learning and building intelligent solutions for real-world problems.',
  about:
    'I am a B.Tech Data Science student passionate about programming, data analytics, artificial intelligence and emerging technologies. I enjoy learning new technologies and developing practical projects that solve real-world problems.',
  institution: 'AITS Tirupati',
  program: 'B.Tech – Data Science',
  yearLabel: 'Currently pursuing 2nd Year',
  // Drop your portrait image in public/profile.jpg and it renders automatically.
  photoPath: '/profile.jpg',
  email: 'ramachandravarma2006@gmail.com',
  emailIsPlaceholder: false,
  linkedinUrl: 'https://linkedin.com/in/yammani-rama-chandra-varma-176699407',
  githubUrl: 'https://github.com/steevejoseph0729-code',
  availability: 'Open to Internships & Collaborations',
}

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'Core Programming',
    note: 'Scripting, problem solving, games & data workflows',
    accent: '#00d4ff',
  },
  {
    name: 'Java',
    category: 'Core Programming',
    note: 'Object-oriented fundamentals & structured logic',
    accent: '#ff2e63',
  },
  {
    name: 'SQL',
    category: 'Data & AI',
    note: 'Relational querying, filtering & structured data',
    accent: '#a855f7',
  },
  {
    name: 'Data Analytics',
    category: 'Data & AI',
    note: 'Exploring datasets, patterns & actionable insights',
    accent: '#00d4ff',
  },
  {
    name: 'Machine Learning',
    category: 'Data & AI',
    note: 'Foundational models, concepts & experimentation',
    accent: '#ff2e63',
  },
  {
    name: 'NumPy',
    category: 'Data & AI',
    note: 'Numerical computing & array manipulation',
    accent: '#00d4ff',
  },
  {
    name: 'Pandas',
    category: 'Data & AI',
    note: 'DataFrames, cleaning & tabular analysis',
    accent: '#a855f7',
  },
  {
    name: 'Matplotlib',
    category: 'Data & AI',
    note: 'Charts, plots & visual data storytelling',
    accent: '#ff2e63',
  },
  {
    name: 'HTML',
    category: 'Web Development',
    note: 'Semantic document structure & accessibility',
    accent: '#ff2e63',
  },
  {
    name: 'CSS',
    category: 'Web Development',
    note: 'Responsive layouts, motion & modern styling',
    accent: '#00d4ff',
  },
  {
    name: 'JavaScript',
    category: 'Web Development',
    note: 'Interactive UI logic & web experiences',
    accent: '#a855f7',
  },
  {
    name: 'Git & GitHub',
    category: 'Tools & Workflow',
    note: 'Version control, repositories & collaboration',
    accent: '#00d4ff',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tripmate-ai',
    index: '01',
    title: 'TripMate AI',
    category: 'AI Web Application',
    summary: 'AI-powered travel planning project.',
    description:
      'An AI-powered travel planning experience built to help travelers organize trips, explore destinations, and generate smart itineraries in an intuitive interface.',
    highlights: [
      'Live deployed web application on Vercel',
      'Designed around practical, AI-assisted travel planning',
      'Clean responsive layout for planning on desktop and mobile',
    ],
    tech: ['AI', 'Web App', 'JavaScript', 'UI/UX'],
    liveUrl: 'https://tripmate-ai-pearl.vercel.app/',
    accent: 'blue',
    motif: 'travel',
  },
  {
    id: 'hangman-game',
    index: '02',
    title: 'Hangman Game',
    category: 'Python Project',
    summary: 'Python-based interactive game.',
    description:
      'A classic interactive Hangman word-guessing game written in Python, reinforcing control flow, string handling, state tracking, and user input validation.',
    highlights: [
      'Interactive terminal-driven gameplay loop',
      'Structured Python logic for word selection & guess tracking',
      'Public source code hosted on GitHub',
    ],
    tech: ['Python', 'Game Logic', 'Git & GitHub'],
    githubUrl: 'https://github.com/steevejoseph0729-code/Hangman-Game',
    accent: 'crimson',
    motif: 'game',
  },
  {
    id: 'robotic-arm-project',
    index: '03',
    title: 'Robotic Arm Project',
    category: 'Robotics Engineering',
    summary: 'Robotics project exploring automated arm motion.',
    description:
      'A hands-on robotics project focused on robotic arm design and movement control, bridging software logic with physical engineering concepts.',
    highlights: [
      'Explores motion and control concepts in robotics',
      'Practical engineering project outside pure coursework',
      'Documentation & files available on GitHub',
    ],
    tech: ['Robotics', 'Control Logic', 'Hardware', 'GitHub'],
    githubUrl: 'https://github.com/steevejoseph0729-code/robotic-arm-project',
    accent: 'violet',
    motif: 'robotics',
  },
  {
    id: 'personal-3d-portfolio',
    index: '04',
    title: 'Personal 3D Portfolio',
    category: 'Creative 3D Web',
    summary: 'Interactive portfolio website.',
    description:
      'A futuristic 3D portfolio website combining React, Three.js, Framer Motion, and glassmorphism to showcase Data Science learning, projects, and interactive visuals.',
    highlights: [
      'Real-time 3D rotating cube with glowing neon rings & particles',
      'Editorial dark aesthetic with smooth scroll-triggered motion',
      'Responsive mobile-first architecture with source on GitHub',
    ],
    tech: ['React', 'Three.js', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://ram-tech-delta.vercel.app/',
    githubUrl: 'https://github.com/steevejoseph0729-code/ram-3d-portfolio',
    accent: 'multi',
    motif: 'portfolio',
  },
]

export const EDUCATION = [
  {
    period: 'Currently Pursuing · 2nd Year',
    degree: 'B.Tech – Data Science',
    institution: 'AITS Tirupati',
    detail:
      'Building a strong foundation in Python, Java, SQL, Data Analytics, Machine Learning, and practical real-world software & AI projects.',
    tags: ['Data Science', 'Python', 'SQL', 'AI & ML'],
    image: '/images/aits-tirupati.jpg',
    imageAlt: 'AITS Tirupati campus building',
  },
  {
    period: 'Diploma Studies',
    degree: 'Diploma',
    institution: 'VCTN Vijayawada (Vikas College of Engineering & Technology)',
    detail:
      'Completed foundational diploma studies at Vikas College of Engineering & Technology (Autonomous), Nunna, Vijayawada — building early technical and engineering discipline.',
    tags: ['Diploma', 'Engineering Foundations', 'VCTN'],
    image: '/images/vctn-vijayawada.jpg',
    imageAlt: 'Vikas College of Engineering & Technology (VCTN) Vijayawada campus',
  },
]

/**
 * Verified certifications earned by Rama Chandra Varma.
 */
export const CERTIFICATIONS: CertificationSlot[] = [
  {
    title: 'GenerativeAI Developer (Gold)',
    issuer: 'FutureSkills Prime · Nasscom IT-ITeS SSC (MeitY, Govt. of India)',
    date: 'December 22, 2026',
    credentialId: 'FSP/2026/12/10630984',
    imageUrl: '/images/cert-nasscom-genai-gold.jpg',
    status: 'added',
  },
  {
    title: 'Get started building with Power BI',
    issuer: 'Microsoft',
    date: 'December 11, 2026',
    imageUrl: '/images/cert-microsoft-powerbi.png',
    status: 'added',
  },
  {
    title: 'AI Tools & Claude Workshop',
    issuer: 'be10X',
    date: 'November 1, 2026',
    imageUrl: '/images/cert-be10x-ai-tools.jpg',
    status: 'added',
  },
]
