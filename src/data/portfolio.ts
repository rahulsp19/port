export type Project = {
  id: string
  name: string
  description: string
  technologies: string[]
  category: 'Web' | 'Developer tools' | 'Systems'
  status: 'Resume project' | 'Concept'
  repositoryUrl?: string
  demoUrl?: string
}

export const portfolio = {
  profile: {
    name: 'Rahul Pagidimarri',
    handle: 'rahul.dev', // Editable display wordmark; not a claimed domain.
    headline: 'Computer Science student · Building practical software',
    availability: 'Open to internships',
    initials: 'RP',
    image: undefined as string | undefined,
    about: [
      'I’m a B.Tech Computer Science and Engineering student at Padmasri Dr. B. V. Raju Institute of Technology. I’m interested in software development, web technologies, and software consulting.',
      'My projects span interactive mapping, developer tools, database engines, and Linux automation. I’m building my understanding of how software works—from interfaces to the systems underneath.',
    ],
    tagline: 'Building useful things, one iteration at a time.',
  },
  links: {
    email: 'rahulspagidimarri43@gmail.com',
    github: 'https://github.com/rahulsp19',
    linkedin: 'https://www.linkedin.com/in/pagidimarri-rahul-satyanarayana-aa5280348/',
    leetcode: 'https://leetcode.com/u/3bQ7mkRqgW/',
    medium: 'https://medium.com/@rahulspagidimarri43',
    stackoverflow: 'https://stackoverflow.com/users/31710761/imlazy',
    codechef: 'https://www.codechef.com/users/rahulsp2006',
    codeforces: 'https://codeforces.com/profile/rahulsp2006',
    resume: '/resume.pdf',
  },
  education: [
    { institution: 'Padmasri Dr. B. V. Raju Institute of Technology', qualification: 'B.Tech · Computer Science and Engineering', location: 'Telangana', dates: 'Aug 2024 – Aug 2028 (expected)', grade: 'CGPA 9.18' },
    { institution: 'Pace Junior Science College', qualification: 'Higher Secondary Education (HSC)', location: 'Maharashtra', dates: '2022 – 2024', grade: '86%' },
  ],
  skills: {
    languages: ['C++', 'Python', 'Java', 'JavaScript', 'Bash'],
    web: ['React', 'TypeScript', 'Node.js'],
    tools: ['SQL', 'PostgreSQL', 'Git', 'Linux', 'OCI'],
    foundations: ['Data structures and algorithms', 'Operating systems', 'Networking'],
  },
  certifications: ['Google IT Automation with Python Certificate', 'Introduction to DevOps by IBM'],
  experience: [] as { organization: string; role: string; dates: string; description: string }[],
  integrations: { githubUsername: 'rahulsp19', musicEnabled: true, spotifyTrack: '0pqnGHJpmpxLKifKRmU6WP' },
}

export const projects: Project[] = [
  { id: 'citysketch', name: 'CitySketch1', description: 'Interactive mapping web app for city layout drawing, annotation, and export, with canvas tools, snapping, geo-pins, and project sharing.', technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'], category: 'Web', status: 'Resume project' },
  { id: 'gitsolve-cli', name: 'Gitsolve — Git Automation', description: 'CLI automation for Git workflows, conflict handling, branch utilities, and developer productivity.', technologies: ['Python', 'Node.js', 'Git CLI'], category: 'Developer tools', status: 'Resume project' },
  { id: 'minidb', name: 'miniDB', description: 'SQL-like C++ database engine with query processing, indexing, storage management, and database operations.', technologies: ['C++', 'STL', 'CMake'], category: 'Systems', status: 'Resume project' },
  { id: 'linux-automation', name: 'Linux Automation Projects', description: 'Bash automation for user/group management and permissions, plus a cron-based server watchdog for monitoring and recovery.', technologies: ['Bash', 'Linux', 'cron'], category: 'Systems', status: 'Resume project' },
  { id: 'fileup', name: 'FileUp', description: 'Encrypted cloud storage concept with client-side encryption and file management. Implementation status to be confirmed.', technologies: ['React (proposed)', 'Tailwind (proposed)', 'Supabase (proposed)', 'AES (proposed)'], category: 'Web', status: 'Concept' },
  { id: 'gitsolve-ai', name: 'GitSolve — AI Issue Resolver', description: 'AI-assisted repository exploration and reviewable issue-resolution workflow concept. Implementation status to be confirmed.', technologies: ['React (proposed)', 'GitHub API (proposed)', 'LLM APIs (proposed)'], category: 'Developer tools', status: 'Concept' },
  { id: 'trash-time', name: 'Trash Time', description: 'Activity discovery concept based on available free time and activity category. Implementation status to be confirmed.', technologies: [], category: 'Web', status: 'Concept' },
]
