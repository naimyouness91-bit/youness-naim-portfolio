import {
  Database,
  GitBranch,
  Laptop,
  Layers,
  Shield,
  Terminal,
} from 'lucide-react'

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: {
      fr: 'Frontend',
      en: 'Frontend',
      ar: 'الواجهة الأمامية',
      zgh: 'ⵜⴰⵙⴳⴰ ⵏ ⵓⵣⴰⵢⴽⵓ',
    },
    icon: Laptop,
    skills: [
      'React.js',
      'Vite',
      'JavaScript',
      'TypeScript',
      'HTML',
      'CSS',
      'Tailwind CSS',
      'Bootstrap',
    ],
  },
  {
    id: 'backend',
    title: {
      fr: 'Backend',
      en: 'Backend',
      ar: 'الواجهة الخلفية',
      zgh: 'ⵜⴰⵙⴳⴰ ⵜⴰⴷⵓⵙⵜ',
    },
    icon: Terminal,
    skills: ['Laravel', 'PHP', 'Python', 'Node.js', 'Express.js'],
  },
  {
    id: 'databases',
    title: {
      fr: 'Bases de données',
      en: 'Databases',
      ar: 'قواعد البيانات',
      zgh: 'ⵜⵉⵙⵉⵍⴰ ⵏ ⵉⵙⴻⴼⴽⴰ',
    },
    icon: Database,
    skills: ['MySQL', 'MongoDB', 'Sequelize', 'NoSQL'],
  },
  {
    id: 'architecture',
    title: {
      fr: 'Architecture & Sécurité',
      en: 'Architecture & Security',
      ar: 'الهندسة والأمن',
      zgh: 'ⵜⴰⵙⴽⴽⵉⵍⵜ ⴷ ⵜⵎⵏⵣⴰⵢⵜ',
    },
    icon: Shield,
    skills: [
      'UML',
      {
        fr: 'Modélisation de projets',
        en: 'Project Design',
        ar: 'نمذجة المشاريع',
        zgh: 'ⴰⵙⴽⴽⵉⵍ ⵏ ⵉⵙⵏⴼⴰⵔⵏ',
      },
      {
        fr: 'Sécurité des données',
        en: 'Data Security',
        ar: 'أمن البيانات',
        zgh: 'ⵜⴰⵎⵏⵣⴰⵢⵜ ⵏ ⵉⵙⴻⴼⴽⴰ',
      },
    ],
  },
  {
    id: 'tools',
    title: {
      fr: 'Outils',
      en: 'Tools',
      ar: 'الأدوات',
      zgh: 'ⵉⵎⵙⵙⵓⴷⵙⵏ',
    },
    icon: GitBranch,
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'PyCharm',
      'XAMPP',
      'MS Office',
      'Canva',
    ],
  },
  {
    id: 'other',
    title: {
      fr: 'Autres',
      en: 'Other',
      ar: 'أخرى',
      zgh: 'ⵢⴰⴹⵏⵉⵏ',
    },
    icon: Layers,
    skills: ['REST APIs', 'Clean Code'],
  },
]
