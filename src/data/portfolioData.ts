import { Project, Skill } from '../types';

export const PERSONAL_INFO = {
  name: 'Sahil Arote',
  title: 'Full Stack Web Developer',
  tagline: 'Building scalable full-stack web applications, integrating reliable API services, and engineering responsive digital solutions.',
  about: 'I am a motivated and detail-oriented B.Sc. Information Technology student with hands-on experience in Full Stack Web Development. Passionate about software development, problem-solving, and building scalable applications.',
  stats: [
    { label: 'Core Projects', value: '4+' },
    { label: 'Expected Graduation', value: '2027' },
    { label: 'Databases Mastered', value: '3' },
    { label: 'Languages', value: 'Python & JS' }
  ],
  socials: {
    github: 'https://github.com/SahilArote',
    linkedin: 'https://linkedin.com/in/sahil-arete',
    twitter: 'https://twitter.com',
    email: 'arotesahil@gmail.com'
  }
};

export const PROJECTS: Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description: 'Complete e-commerce platform featuring secure user authentication, shopping cart, order management, and dual payment gateway integrations.',
    category: 'Full Stack Web',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&h=600&q=80',
    tags: ['Python', 'Django', 'PostgreSQL', 'Razorpay', 'PayPal', 'HTML5', 'CSS3', 'JavaScript'],
    demoUrl: 'https://trivon.onrender.com/',
    githubUrl: 'https://github.com/SahilArote/trivon',
    impact: 'Integrated Razorpay and PayPal with dynamic admin catalog metrics',
    longDescription: 'A production-ready e-commerce site utilizing Python/Django and PostgreSQL. The application manages user accounts, handles search/filter mechanisms for products, coordinates a fully interactive shopping cart experience, processes payments securely using Razorpay and PayPal, integrates third-party delivery APIs, and hosts an admin panel for stock management.'
  },
  {
    id: 'society-management',
    title: 'Society Management System',
    description: 'A MyGate-inspired housing society dashboard tracking visitor registrations, resident records, and maintenance complaints.',
    category: 'Full Stack Web',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&h=600&q=80',
    tags: ['Node.js', 'React.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
    demoUrl: '#',
    githubUrl: 'https://github.com/SahilArote',
    impact: 'Visitor management & role-based access control system',
    longDescription: 'An enterprise-style visitor security tracker matching the core logic of MyGate. Implemented role-based login portals for residents, security guards, and system administrators. Features live visitor logging, complaint submission and tracking system, resident directories, and secure REST APIs powered by Node.js, Express, and MongoDB.'
  },
  {
    id: 'smart-gram-panchayat',
    title: 'Smart Gram Panchayat System',
    description: 'A digital governance platform for civic grievance management, certificate issuance, and secure citizen communication.',
    category: 'Full Stack Web',
    image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&h=600&q=80',
    tags: ['Node.js', 'React.js', 'MySQL', 'Express.js', 'Bootstrap'],
    demoUrl: '#',
    githubUrl: 'https://github.com/SahilArote',
    impact: 'Automated citizen service request portal and grievance tracker',
    longDescription: 'A community digital portal designed to bring transparency and efficiency to local governance processes. Registered citizens can lodge local grievances, track status updates, apply for community documents/certificates, and access public notifications. Built with React.js, Express, and MySQL for robust structured records.'
  },
  {
    id: 'chat-plus',
    title: 'ChatPlus Messenger',
    description: 'Real-time chatting platform featuring instant messaging rooms, user state notifications, and chat historical logs.',
    category: 'Full Stack Web',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=800&h=600&q=80',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'React.js'],
    demoUrl: '#',
    githubUrl: 'https://github.com/SahilArote',
    impact: 'Low-latency Socket.io communication & user presence checks (Ongoing)',
    longDescription: 'A scalable real-time chat solution. Leverages WebSockets (Socket.io) to deliver instant messages between active users, tracks online/offline states, caches historical chat messages in MongoDB, and supports channels/room configurations.'
  }
];

export const SKILLS: Skill[] = [
  // Frontend
  { name: 'React.js', category: 'Frontend', level: 90, iconName: 'React' },
  { name: 'JavaScript', category: 'Frontend', level: 92, iconName: 'JavaScript' },
  { name: 'HTML5', category: 'Frontend', level: 95, iconName: 'HTML5' },
  { name: 'CSS3', category: 'Frontend', level: 90, iconName: 'CSS3' },
  
  // Backend
  { name: 'Node.js', category: 'Backend', level: 88, iconName: 'Node' },
  { name: 'Express.js', category: 'Backend', level: 85, iconName: 'Express' },
  { name: 'Django', category: 'Backend', level: 80, iconName: 'Django' },
  { name: 'Python', category: 'Backend', level: 85, iconName: 'Python' },

  // Others (Databases & Tools)
  { name: 'MySQL', category: 'Others', level: 85, iconName: 'MySQL' },
  { name: 'MongoDB', category: 'Others', level: 82, iconName: 'MongoDB' },
  { name: 'PostgreSQL', category: 'Others', level: 80, iconName: 'PostgreSQL' },
  { name: 'Git & GitHub', category: 'Others', level: 88, iconName: 'Git' },
  { name: 'Postman', category: 'Others', level: 85, iconName: 'Postman' },
  { name: 'REST APIs', category: 'Others', level: 90, iconName: 'API' }
];
