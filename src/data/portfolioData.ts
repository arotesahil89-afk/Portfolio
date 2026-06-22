import { Project, Skill } from '../types';

export const PERSONAL_INFO = {
  name: 'Sahil Arote',
  title: 'Freelance Designer & Developer',
  tagline: 'Crafting premium digital products, high-fidelity interfaces, and highly performant full-stack interactive experiences.',
  about: 'I am a passionate designer and full-stack developer based in India. I bridge the gap between complex engineering requirements and breathtaking aesthetic designs. Every pixel is crafted with intent, every transition calibrated for delight.',
  stats: [
    { label: 'Years of Craft', value: '4+' },
    { label: 'Completed Products', value: '24+' },
    { label: 'Satisfied Partners', value: '100%' },
    { label: 'Coffee Cups Brewed', value: '840+' }
  ],
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    email: 'arotesahil2@gmail.com'
  }
};

export const PROJECTS: Project[] = [
  {
    id: 'aether-os',
    title: 'Aether OS',
    description: 'A futuristic browser-based desktop environment built with React, Tailwind, and Motion for fluid interactions.',
    category: 'Product Design & Development',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&h=600&q=80',
    tags: ['React', 'TypeScript', 'Motion', 'Tailwind CSS', 'Vite'],
    demoUrl: '#',
    githubUrl: '#',
    impact: '15,000+ Active Users & Starred on Product Hunt',
    longDescription: 'Aether OS is a passion project reimagining the workspace interface of the future. It features full windowing, customizable widgets, responsive file explorer modules, real-time weather integration, and highly fluid desktop icons that feel physical on user hover and drag actions.'
  },
  {
    id: 'veloce-analytics',
    title: 'Veloce Analytics',
    description: 'High-performance dark-themed visual analytics dashboard featuring responsive bento-grids and interactive charts.',
    category: 'Dashboard & Data Viz',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&h=600&q=80',
    tags: ['Next.js', 'D3.js', 'Recharts', 'Tailwind CSS', 'Radix UI'],
    demoUrl: '#',
    githubUrl: '#',
    impact: 'Optimized page loads by 140% and expanded retention',
    longDescription: 'Veloce is a data analytics console designed for speed. Leveraging lightweight data parsing and custom D3 configurations, we render hundreds of live data points with near-zero latency, featuring beautiful visual themes, responsive bento grids, and multi-format export integrations.'
  },
  {
    id: 'solstice-studio',
    title: 'Solstice Home App',
    description: 'Smart home automation visualization client and responsive controller console with smooth interactive states.',
    category: 'Mobile & Web Application',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&h=600&q=80',
    tags: ['React Native', 'Node.js', 'Socket.io', 'Tailwind CSS', 'Framer Motion'],
    demoUrl: '#',
    githubUrl: '#',
    impact: 'Unified 12 smart protocols into a single instant UI',
    longDescription: 'Solstice is a conceptual dashboard unified to simplify smart home integrations. It contains a real-time responsive model grid that lets users toggle lights, check energy diagnostics, view active security footage, and automate circadian themes via clean visual selectors.'
  },
  {
    id: 'zenlist-app',
    title: 'ZenList Workspace',
    description: 'Distraction-free high-end planning environment centering focus modes and cognitive calm.',
    category: 'Productivity Tool',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&h=600&q=80',
    tags: ['React', 'Zustand', 'IndexedDB', 'Tailwind CSS', 'Motion'],
    demoUrl: '#',
    githubUrl: '#',
    impact: 'Voted Best Minimalist Planner utility of the Year',
    longDescription: 'ZenList is designed to help creatives organize thoughts without layout noise. Featuring keyboard-driven workflows, localized persistence, interactive scratchpads, progress timelines, and elegant ticking sounds, it creates an immersive cocoon for high-performance cognitive sprints.'
  }
];

export const SKILLS: Skill[] = [
  // Frontend
  { name: 'React / Next.js', category: 'Frontend', level: 95, iconName: 'React' },
  { name: 'TypeScript', category: 'Frontend', level: 90, iconName: 'TypeScript' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 98, iconName: 'Tailwind' },
  { name: 'Motion / Framer', category: 'Frontend', level: 92, iconName: 'Motion' },
  { name: 'Redux / Zustand', category: 'Frontend', level: 85, iconName: 'State' },
  
  // Backend
  { name: 'Node.js / Express', category: 'Backend', level: 88, iconName: 'Node' },
  { name: 'PostgreSQL / SQL', category: 'Backend', level: 82, iconName: 'Database' },
  { name: 'MongoDB / Firestore', category: 'Backend', level: 85, iconName: 'NoSQL' },
  { name: 'REST APIs / GraphQL', category: 'Backend', level: 90, iconName: 'API' },
  
  // Design
  { name: 'Figma UI/UX', category: 'Design', level: 95, iconName: 'Figma' },
  { name: 'Prototyping & Motion Design', category: 'Design', level: 90, iconName: 'Prototype' },
  { name: 'Visual Hierarchy & Branding', category: 'Design', level: 92, iconName: 'Branding' },
  { name: 'Design Systems', category: 'Design', level: 94, iconName: 'System' },

  // Others
  { name: 'Vite & Build Tooling', category: 'Others', level: 88, iconName: 'Vite' },
  { name: 'Git & GitHub workflows', category: 'Others', level: 90, iconName: 'Git' },
  { name: 'Docker / Cloud Run', category: 'Others', level: 78, iconName: 'Cloud' },
  { name: 'Clustering & WebSockets', category: 'Others', level: 80, iconName: 'Websocket' }
];
