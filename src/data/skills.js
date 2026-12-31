export const ABOUT_CONTENT = {
  eyebrow: 'About Me',
  title: 'Crafting Reliable Full-Stack Systems from Backend to UI',
  subtitle:
    'Focused on clean architecture, secure RESTful APIs, responsive React interfaces, and continuous growth into modern AI engineering.',
  paragraphs: [
    'I am Harsh Singh, a Java Full Stack Developer and MCA student passionate about building secure, scalable, and user-friendly web applications.',
    'I have hands-on experience developing backend applications using Java, Spring Boot, Spring Security, JWT authentication, REST APIs, Hibernate, and JPA. I also work with React.js to build modern frontend interfaces and use MySQL and PostgreSQL for database management.',
    'I have a strong understanding of Object-Oriented Programming, Data Structures and Algorithms, DBMS, MVC architecture, and layered application architecture.',
    'I am also interested in Generative AI, Large Language Models, Prompt Engineering, RAG, Embeddings, and Spring AI.',
  ],
  quickFacts: [
    { label: 'Name', value: 'Harsh Singh', icon: 'User' },
    { label: 'Role', value: 'Java Full Stack Developer', icon: 'Briefcase' },
    { label: 'Education', value: 'MCA Student', icon: 'GraduationCap' },
    { label: 'Location', value: 'Noida, India', icon: 'MapPin' },
  ],
  foundations: [
    'Object-Oriented Programming',
    'Data Structures & Algorithms',
    'DBMS',
    'MVC Architecture',
    'Layered Application Architecture',
  ],
  pillars: [
    {
      title: 'Backend Engineering',
      description:
        'Java, Spring Boot, Spring Security, JWT authentication, REST APIs, Hibernate, and JPA.',
      icon: 'Server',
      accent: 'text-indigo-300 bg-indigo-500/10 border-indigo-400/25',
    },
    {
      title: 'Frontend & Databases',
      description:
        'Modern interfaces built with React.js backed by structured MySQL and PostgreSQL databases.',
      icon: 'Layout',
      accent: 'text-cyan-300 bg-cyan-500/10 border-cyan-400/25',
    },
    {
      title: 'Generative AI Interest',
      description:
        'Exploring LLMs, Prompt Engineering, RAG, Embeddings, and Spring AI integration.',
      icon: 'Sparkles',
      accent: 'text-violet-300 bg-violet-500/10 border-violet-400/25',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used across backend logic, database queries, and web UIs.',
    icon: 'Code2',
    accent: {
      iconBox: 'text-amber-300 bg-amber-500/10 border-amber-400/25',
      glow: 'hover:border-amber-400/35 hover:shadow-[0_12px_36px_-18px_rgba(251,191,36,0.35)]',
      dot: 'bg-amber-400',
    },
    skills: [
      { name: 'Java', icon: 'Cpu' },
      { name: 'SQL', icon: 'Database' },
      { name: 'JavaScript', icon: 'Braces' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Server-side frameworks, security, persistence, and service architecture.',
    icon: 'Server',
    accent: {
      iconBox: 'text-indigo-300 bg-indigo-500/10 border-indigo-400/25',
      glow: 'hover:border-indigo-400/40 hover:shadow-[0_12px_36px_-18px_rgba(99,102,241,0.45)]',
      dot: 'bg-indigo-400',
    },
    skills: [
      { name: 'Spring Boot', icon: 'Server' },
      { name: 'Spring MVC', icon: 'Workflow' },
      { name: 'Spring Security', icon: 'ShieldCheck' },
      { name: 'JWT', icon: 'KeyRound' },
      { name: 'Hibernate', icon: 'Layers' },
      { name: 'Spring Data JPA', icon: 'Database' },
      { name: 'JDBC', icon: 'HardDrive' },
      { name: 'REST APIs', icon: 'Globe' },
      { name: 'Microservices', icon: 'Boxes' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Component-driven interfaces with responsive layouts and modern styling.',
    icon: 'Layout',
    accent: {
      iconBox: 'text-cyan-300 bg-cyan-500/10 border-cyan-400/25',
      glow: 'hover:border-cyan-400/40 hover:shadow-[0_12px_36px_-18px_rgba(34,211,238,0.4)]',
      dot: 'bg-cyan-400',
    },
    skills: [
      { name: 'HTML5', icon: 'FileCode2' },
      { name: 'CSS3', icon: 'Layout' },
      { name: 'JavaScript', icon: 'Braces' },
      { name: 'React.js', icon: 'Code2' },
      { name: 'Tailwind CSS', icon: 'Sparkles' },
      { name: 'Responsive Design', icon: 'Globe' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational storage systems and fast in-memory data caching.',
    icon: 'Database',
    accent: {
      iconBox: 'text-emerald-300 bg-emerald-500/10 border-emerald-400/25',
      glow: 'hover:border-emerald-400/40 hover:shadow-[0_12px_36px_-18px_rgba(52,211,153,0.35)]',
      dot: 'bg-emerald-400',
    },
    skills: [
      { name: 'MySQL', icon: 'Database' },
      { name: 'PostgreSQL', icon: 'Database' },
      { name: 'Redis', icon: 'HardDrive' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    description: 'Daily tooling for version control, API testing, builds, containers, and deployment.',
    icon: 'Wrench',
    accent: {
      iconBox: 'text-sky-300 bg-sky-500/10 border-sky-400/25',
      glow: 'hover:border-sky-400/40 hover:shadow-[0_12px_36px_-18px_rgba(56,189,248,0.35)]',
      dot: 'bg-sky-400',
    },
    skills: [
      { name: 'Git', icon: 'GitBranch' },
      { name: 'GitHub', icon: 'GitHub' },
      { name: 'Postman', icon: 'Globe' },
      { name: 'Maven', icon: 'Boxes' },
      { name: 'Docker', icon: 'Boxes' },
      { name: 'JUnit', icon: 'FlaskConical' },
      { name: 'Jira', icon: 'Kanban' },
      { name: 'IntelliJ IDEA', icon: 'Terminal' },
      { name: 'VS Code', icon: 'FileCode2' },
      { name: 'Vercel', icon: 'Cloud' },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    description: 'Emerging AI stack and patterns for integrating large language models.',
    icon: 'Sparkles',
    accent: {
      iconBox: 'text-violet-300 bg-violet-500/10 border-violet-400/25',
      glow: 'hover:border-violet-400/40 hover:shadow-[0_12px_36px_-18px_rgba(167,139,250,0.45)]',
      dot: 'bg-violet-400',
    },
    skills: [
      { name: 'Spring AI', icon: 'Cpu' },
      { name: 'Generative AI Fundamentals', icon: 'Sparkles' },
      { name: 'LLMs', icon: 'Brain' },
      { name: 'Prompt Engineering', icon: 'MessageSquare' },
      { name: 'RAG', icon: 'BookOpen' },
      { name: 'Embeddings', icon: 'Layers' },
      { name: 'LLM API Integration', icon: 'Workflow' },
    ],
  },
];
