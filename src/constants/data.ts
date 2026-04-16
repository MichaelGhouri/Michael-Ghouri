import { Project, Experience, Skill } from '../types/index';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'AI-Powered Code Analyzer',
    description: 'A tool that uses Gemini to analyze code quality and suggest improvements.',
    image: 'https://picsum.photos/seed/code/800/600',
    tags: ['React', 'Node.js', 'Gemini API', 'Tailwind'],
    githubUrl: 'https://github.com/MichaelGhouri',
    featured: true,
    createdAt: Date.now(),
  },
  {
    id: '2',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with real-time inventory management.',
    image: 'https://picsum.photos/seed/shop/800/600',
    tags: ['Next.js', 'Firebase', 'Stripe'],
    githubUrl: 'https://github.com/MichaelGhouri',
    featured: true,
    createdAt: Date.now(),
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: '1',
    company: 'Tech Solutions Inc.',
    role: 'Senior Full Stack Engineer',
    location: 'Remote',
    period: '2022 - Present',
    description: [
      'Led the development of a high-traffic SaaS platform.',
      'Optimized database queries reducing latency by 40%.',
      'Mentored junior developers and implemented CI/CD pipelines.'
    ],
    skills: ['React', 'Node.js', 'AWS', 'Docker']
  },
  {
    id: '2',
    company: 'Innovate Web',
    role: 'Full Stack Developer',
    location: 'New York, NY',
    period: '2020 - 2022',
    description: [
      'Developed responsive web applications for various clients.',
      'Integrated third-party APIs and payment gateways.',
      'Improved SEO performance by 25%.'
    ],
    skills: ['Vue.js', 'Express', 'PostgreSQL']
  }
];

export const SKILLS: Skill[] = [
  { name: 'React', category: 'Frontend', level: 95 },
  { name: 'TypeScript', category: 'Frontend', level: 90 },
  { name: 'Node.js', category: 'Backend', level: 85 },
  { name: 'Firebase', category: 'Backend', level: 80 },
  { name: 'Tailwind CSS', category: 'Frontend', level: 95 },
  { name: 'Docker', category: 'Tools', level: 75 },
];
