export const profile = {
  name: 'Alireza Pakdaman',
  headline: 'Software Developer',
  tagline:
    'I built a TTC delay forecast, an exam-seating program for Ontario Tech’s test centre, and the generative AI for a live opera. I’m a data analyst at the university, where I finish my computer science degree in April 2027.',
  location: 'Greater Toronto Area, Canada',
  email: 'alirezapakdaman23@gmail.com',
  github: 'https://github.com/alireza-pakdaman',
  githubUser: 'alireza-pakdaman',
  linkedin: 'https://www.linkedin.com/in/alireza-pakdaman',
  resume: '/resume.pdf',
  site: 'https://alirezapakdaman.com',
  gradYear: 2027,
} as const;

export interface Role {
  org: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  summary?: string;
  tags?: string[];
  /** Optional proof links (verifiable credentials, certificates, production pages). */
  links?: { label: string; href: string }[];
}

export const experience: Role[] = [
  {
    org: 'Ontario Tech University',
    title: 'Data Analyst',
    start: 'May 2025',
    end: 'Present',
    location: 'Oshawa, ON',
    summary:
      'Write and maintain the Python and R pipelines behind recurring student and financial reports, which staff read in Power BI, Excel or as PDF. Built an exam-seating program for the test centre. Together they save staff more than 20 hours a month.',
    tags: ['Python', 'R', 'SQL', 'Power BI', 'Excel'],
    links: [{ label: 'Exam seating', href: '/projects/exam-seating/' }],
  },
  {
    org: 'Ontario Tech University',
    title: 'Undergraduate R&D Scientist',
    start: 'Jul 2025',
    end: 'Oct 2025',
    location: 'Oshawa, ON',
    summary:
      'Sole developer of the generative-AI pipeline for “Meladramma-AI,” a live opera that premiered at the Regent Theatre in September 2025. Built and trained the GAN and diffusion models behind its vocal textures and stage visuals. Selected by Professor Carolyn (Bland) McGregor AM, Dean of the Faculty of Business and Information Technology.',
    tags: ['GANs', 'Diffusion models', 'Generative AI'],
    links: [
      {
        label: 'Meladramma-AI production',
        href: 'https://businessandit.ontariotechu.ca/fbit-xo/arts-and-humanities/meladramma-ai1.php',
      },
    ],
  },
  {
    org: 'Wouessi Digital',
    title: 'Software Development Trainee',
    start: 'Jan 2025',
    end: 'Apr 2025',
    location: 'Toronto, ON',
    summary:
      'Full-stack development on an employee management system, building frontend features and API integration on a production codebase.',
    tags: ['Full-stack', 'React', 'REST APIs'],
    links: [
      {
        label: 'Verify credential',
        href: 'https://credsverse.com/credentials/bedff4d7-5e5a-4262-b1dc-2c7d36e0dfea',
      },
    ],
  },
  {
    org: 'Dexlab',
    title: 'Software Developer (internship)',
    start: 'Sep 2024',
    end: 'Jan 2025',
    location: 'Ontario, Canada',
    summary:
      'Wrote, debugged and shipped features on a small team, across application and network-security work.',
    tags: ['Software engineering', 'Network security'],
  },
  {
    org: 'Nordvern International',
    title: 'IT Web Development & Azure Cloud',
    start: 'May 2023',
    end: 'Jan 2025',
    location: 'Toronto, ON',
    summary:
      'Built the company website and its hosting and deployment. Ran the Azure environment and servers, wrote the SQL reporting used day to day, and set up backup, recovery and access controls. Employee of the Year.',
    tags: ['Azure', 'SQL', 'Linux', 'DNS / TLS'],
    links: [{ label: 'Certificate of Excellence', href: '/certificates/nordvern-employee-of-the-year.jpg' }],
  },
  {
    org: 'Alphesda Interactive',
    title: 'Web Developer (internship)',
    start: 'May 2022',
    end: 'Sep 2022',
    location: 'Melbourne, Australia (remote)',
    summary: 'Built and maintained client-facing web experiences.',
    tags: ['Web', 'JavaScript'],
  },
];

export const education = {
  school: 'Ontario Tech University',
  degree: 'BSc (Hons) Computer Science',
  start: 'Sep 2022',
  end: 'Apr 2027 (expected)',
};

export const award = {
  title: '1st place, AI competition in Turkey',
  date: 'Sep 2025',
  summary: 'Built the team’s model, which finds landmarks on hoof X-rays.',
};

export const certifications: { label: string; href?: string }[] = [
  {
    label: 'Certificate of Excellence, Nordvern (Employee of the Year)',
    href: '/certificates/nordvern-employee-of-the-year.jpg',
  },
  {
    label: 'Seize the Moment: Software Development Training',
    href: 'https://verified.sertifier.com/en/verify/94363823464834/',
  },
  {
    label: 'TryHackMe: Pre Security',
    href: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-KERN8WSWK6.png',
  },
  {
    label: 'TryHackMe: Introduction to Cyber Security',
    href: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-9IQXQLWNNQ.png',
  },
  {
    label: 'SDF-TS Training Cohort 2: Certificate of Completion',
    href: 'https://credsverse.com/credentials/bedff4d7-5e5a-4262-b1dc-2c7d36e0dfea',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'SQL', 'R', 'Java', 'C++', 'TypeScript', 'JavaScript'] },
  {
    group: 'Data & AI',
    items: ['ETL pipelines', 'pandas', 'NumPy', 'Excel', 'Power BI', 'Tableau', 'PyTorch', 'TensorFlow', 'GANs & diffusion models', 'OpenCV', 'Jupyter'],
  },
  { group: 'Web', items: ['React', 'Astro', 'Flask', 'Node.js', 'HTML/CSS', 'REST APIs'] },
  { group: 'Cloud & tools', items: ['Microsoft Azure', 'AWS', 'Docker', 'Linux', 'PostgreSQL', 'Git & GitHub', 'GitHub Actions', 'pytest'] },
];
