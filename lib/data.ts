export const PROFILE = {
  name: 'ZOROSS MAGSAYO',
  email: 'zorossmagsayo@gmail.com',
  photo: 'https://i.postimg.cc/gJG0MGhC/43db0834-f285-46e5-a335-b9fa2f9f9139.jpg',
  github: 'https://github.com/zrssmgsy',
  location: 'Gitagum, Misamis Oriental, Philippines',
  // TODO: PASTE YOUR CV LINK HERE - Replace "#" with your CV link
  cv: '#',
  // TODO: PASTE YOUR LINKEDIN LINK HERE - Replace "#" with your LinkedIn link
  linkedin: '#',
}

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export type Project = {
  title: string
  tech: string[]
  description: string
  live: string
  code: string
  image: string
}

export const PROJECTS: Project[] = [
  {
    title: 'Seedling Survival Monitor - PunoWatch',
    tech: ['React', 'PHP', 'MySQL'],
    description:
      'A web-based seedling survival monitor for reforestation teams. Map every planting site in one place, record each planting, log visits, and track survival rates at a glance. Built with React, PHP & MySQL with role-based access for Officers and Volunteers.',
    live: 'https://punowatch.freedev.app',
    code: 'https://github.com/zrssmgsy/punowatch-web-based',
    image: 'https://i.postimg.cc/ZYMTN8fd/Screenshot-2026-12-25-123708.png',
  },
  {
    title: 'E-Commerce Demo Store - Northfield Store',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    description:
      'A responsive e-commerce demo store with product listing, product filter, cart, and checkout UI. Focused on clean UI and fast loading.',
    live: 'https://northfield-store.vercel.app',
    code: 'https://github.com/zrssmgsy/northfield-store',
    image: 'https://i.postimg.cc/76LkGh0C/Screenshot-2026-12-25-123911.png',
  },
  {
    title: 'Cafe Reservation System - Ember Oak Cafe',
    tech: ['React', 'Vite', 'JavaScript'],
    description:
      'A cafe reservation website with table booking form, menu display, and responsive design for mobile and desktop.',
    live: 'https://emberoakcafe.vercel.app',
    code: 'https://github.com/zrssmgsy/ember-oak-cafe',
    image: 'https://i.postimg.cc/SxpbLDCZ/Screenshot-2026-12-25-124056.png',
  },
]

export type Certificate = { title: string; description: string; image: string }

export const CERTIFICATES: Certificate[] = [
  {
    title: 'HackerRank - Python (Basic)',
    description: 'Python fundamentals, data types, and problem solving',
    image: 'https://i.postimg.cc/Pfg5cb1c/python-basic-certificate.png',
  },
  {
    title: 'HackerRank - SQL (Basic)',
    description: 'SQL queries, filtering, joins, and database basics',
    image: 'https://i.postimg.cc/x1RjcWBS/sql-basic-certificate.png',
  },
  {
    title: 'HackerRank - React (Basic)',
    description: 'React components, props, state, and frontend development',
    image: 'https://i.postimg.cc/mrpbS7bX/react-basic-certificate.png',
  },
]

export const SKILLS = [
  { group: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Tailwind CSS'] },
  { group: 'Backend', items: ['PHP', 'MySQL', 'REST API'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Vercel', 'Figma'] },
]
