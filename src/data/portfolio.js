export const profile = {
  name: 'Karneish S',
  firstName: 'KARNEISH',
  initial: 'S',
  role: 'Cybersecurity Analyst',
  status: 'Open to opportunities',
  email: 'karneish.sk@gmail.com',
  phone: '+91 9962425526',
  phoneHref: 'tel:+919962425526',
  location: 'Puducherry, India',
  nationality: 'Indian',
  linkedin: 'https://www.linkedin.com/in/karneish',
  linkedinLabel: 'linkedin.com/in/karneish',
  github: 'https://github.com/karneish',
  githubLabel: 'github.com/karneish',
  resume: `${import.meta.env.BASE_URL}resume.pdf`,
  resumeName: 'Karneish_S_Cybersecurity_Analyst_Resume.pdf',
  tagline:
    'Security operations, threat detection, and vulnerability assessment — built through hands-on labs, research, and real-world engineering.',
  summary:
    'Cybersecurity-focused professional with a foundation in information security, network security, security operations, threat analysis, vulnerability management, and incident response. Hands-on exposure through projects involving SIEM implementation, security monitoring, log analysis, network investigation, and security assessment using industry-relevant tools and frameworks.',
  focus: ['Security Operations', 'Threat Detection', 'Vulnerability Assessment', 'Incident Response'],
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: '8.83', suffix: '/10', label: 'CGPA' },
  { value: '02', label: 'Internships' },
  { value: '02', label: 'Cyber Simulations' },
  { value: '2027', label: 'Graduation' },
];

export const tickerItems = [
  'SIEM',
  'Threat Detection',
  'Vulnerability Assessment',
  'Incident Response',
  'MITRE ATT&CK',
  'Nmap',
  'Wireshark',
  'Burp Suite',
  'Splunk',
  'Wazuh',
  'OWASP Top 10',
  'NIST CSF',
  'CVE / CVSS',
  'Linux',
  'Cloud Security',
];

export const experience = [
  {
    role: 'Product Development Intern — Java',
    company: 'DataSwitch Inc.',
    period: 'Feb — Mar 2026',
    tag: 'INTERNSHIP',
    summary: 'Enterprise data integration and backend engineering.',
    bullets: [
      'Built and troubleshot ETL workflows with Talend and SSIS, resolving XML-to-JSON transformation issues and improving data integration across multiple enterprise systems.',
      'Performed database validation, REST API testing, and backend debugging with SQL and Postman, ensuring data accuracy, application reliability, and seamless API communication.',
      'Collaborated with senior developers in an Agile environment to investigate technical issues, document solutions, and maintain reliable backend services using Git and Jira.',
    ],
    tags: ['Java', 'Talend', 'SSIS', 'SQL', 'Postman', 'Git', 'Jira'],
  },
  {
    role: 'Full Stack Web Developer',
    company: 'Shine Craft Technologies',
    period: 'Apr — Sep 2026',
    tag: 'FULL STACK',
    summary: 'Full-stack payroll platform and production backend services.',
    bullets: [
      'Contributed to a full-stack payroll management application using Next.js, React, TypeScript, Node.js, Express.js, and PostgreSQL — implementing employee management, administrative dashboards, authentication, and RESTful API integration.',
      'Developed payroll and attendance workflows with Prisma ORM, supporting salary calculations, CSV/XLSX uploads, employee records, attendance tracking, and Jibble API integration through OAuth 2.0.',
      'Implemented automated payslip generation with Puppeteer and HTML-to-PDF rendering, alongside backend services for salary processing, PDF downloads, SMTP integration, audit logging, and database management.',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'OAuth 2.0'],
  },
];

export const projects = [
  {
    id: 'amdl',
    index: 'PRJ_01',
    type: 'RESEARCH',
    title: 'Adaptive Multi-Model Adversarial Fraud Detection',
    subtitle: 'AMDL-TPNE · graph-based fraud intelligence',
    period: 'Jul — Nov 2026',
    accent: 'green',
    visual: 'graph',
    bullets: [
      'Developed an adaptive fraud detection framework combining Temporal Node Embedding (TPNE) and self-supervised graph learning to identify multi-round adversarial promotional fraud using temporal and structural account behaviour.',
      'Implemented an adaptive ensemble of XGBoost, Histogram Gradient Boosting, and Extra Trees with F1-proportional weighting and warm-start retraining.',
      'Evaluated adversarial robustness and detection performance across graph-based fraud scenarios.',
    ],
    tags: ['Python', 'Graph Learning', 'TPNE', 'XGBoost', 'Ensemble ML', 'Adversarial ML'],
    link: 'https://github.com/karneish/enhanced-multiround-promo-fraud',
    linkLabel: 'View repository',
  },
  {
    id: 'netlab',
    index: 'PRJ_02',
    type: 'LAB',
    title: 'Network Security & Vulnerability Assessment Lab',
    subtitle: 'Recon · enumeration · VAPT · CVSS triage',
    period: 'Feb — Jun 2026',
    accent: 'cyan',
    visual: 'radar',
    bullets: [
      'Conducted network reconnaissance, host discovery, port scanning, service enumeration, and packet analysis with Nmap, Wireshark, and Linux to investigate protocols, vulnerabilities, and suspicious traffic.',
      'Performed authorized VAPT with OpenVAS and Burp Suite to identify network and web application vulnerabilities, authentication weaknesses, and OWASP Top 10 risks.',
      'Applied CVE/CVSS classification and prepared risk-prioritized remediation reports.',
    ],
    tags: ['Nmap', 'Wireshark', 'OpenVAS', 'Burp Suite', 'Kali Linux', 'CVSS'],
    link: 'https://github.com/karneish',
    linkLabel: 'More on GitHub',
  },
];

export const skillGroups = [
  {
    title: 'Cybersecurity Fundamentals',
    icon: 'shield',
    accent: 'green',
    items: [
      'Network Security',
      'Information Security',
      'Security Operations (SOC)',
      'SIEM',
      'Threat Detection',
      'Incident Response',
      'Vulnerability Assessment',
      'Risk Assessment',
      'Cloud Security',
      'Application Security',
      'API Security',
    ],
  },
  {
    title: 'Networking',
    icon: 'network',
    accent: 'cyan',
    items: [
      'TCP/IP',
      'DNS',
      'DHCP',
      'HTTP/HTTPS',
      'OSI Model',
      'IP Addressing',
      'Subnetting',
      'Firewalls',
      'VPN',
      'Network Protocols',
      'Network Traffic Analysis',
    ],
  },
  {
    title: 'Security Tools',
    icon: 'wrench',
    accent: 'violet',
    items: ['Wireshark', 'Nmap', 'Burp Suite', 'Splunk', 'Wazuh', 'Kali Linux', 'VirusTotal', 'Windows Defender'],
  },
  {
    title: 'Operating Systems',
    icon: 'monitor',
    accent: 'green',
    items: ['Linux (Ubuntu, Kali)', 'Windows', 'Linux Command Line', 'Windows Event Logs', 'System Log Analysis'],
  },
  {
    title: 'Programming & Scripting',
    icon: 'code',
    accent: 'cyan',
    items: ['Python', 'Java', 'SQL', 'Bash', 'PowerShell'],
  },
  {
    title: 'Frameworks & Security Concepts',
    icon: 'layers',
    accent: 'violet',
    items: [
      'MITRE ATT&CK',
      'OWASP Top 10',
      'NIST Cybersecurity Framework',
      'ISO/IEC 27001',
      'CVE',
      'CVSS',
      'IAM',
      'RBAC',
      'MFA',
      'IDS/IPS',
      'Encryption',
      'Hashing',
      'Authentication',
      'Authorization',
      'Endpoint Security',
    ],
  },
  {
    title: 'Academic & Technical Foundations',
    icon: 'book',
    accent: 'green',
    items: [
      'Computer Networks',
      'Operating Systems',
      'Database Management Systems',
      'Data Structures',
      'Programming Fundamentals',
    ],
  },
];

export const certifications = [
  {
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte',
    date: 'Nov 2026',
    kind: 'Job Simulation',
  },
  {
    title: 'Cyber Security Operations Job Simulation',
    issuer: 'DATACOM',
    date: 'Nov 2026',
    kind: 'Job Simulation',
  },
];

export const achievements = [
  {
    title: 'Top 10% Performer',
    context: 'Product Teardown Competition',
    org: 'Product Space',
    date: 'Jul — Aug 2025',
    kind: 'Recognition',
  },
  {
    title: 'Best Team Award',
    context: 'National-Level Hackathon',
    org: 'National-Level Hackathon',
    date: 'Mar 2025',
    kind: 'Award',
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Rajiv Gandhi College of Engineering and Technology',
    location: 'Puducherry, India',
    period: 'Expected 2027',
    scoreLabel: 'CGPA',
    score: '8.83',
    scoreSuffix: '/10',
    featured: true,
  },
  {
    degree: 'Higher Secondary School Certificate (HSC)',
    institution: 'Petit Seminaire Higher Secondary School',
    location: 'Pondicherry, India',
    period: 'Completed',
    scoreLabel: 'Percentage',
    score: '70',
    scoreSuffix: '%',
  },
  {
    degree: 'Secondary School Leaving Certificate (SLSC)',
    institution: 'Petit Seminaire Higher Secondary School',
    location: 'Pondicherry, India',
    period: 'Completed',
    scoreLabel: 'Percentage',
    score: '75',
    scoreSuffix: '%',
  },
];
