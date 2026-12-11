export const profile = {
  name: "Mary Immaculata Akussah",
  title: "Frontend Developer, Cloud Engineer & Product Manager",
  email: "maryakussah123@gmail.com",
  phone: "+233 54 072 2872",
  city: "Greater Accra, Ghana",
  degree: "BSc. Computer Science",
  github: "https://github.com/MaryAkussah",
  linkedin: "https://linkedin.com/in/mary-immaculata-akussah",
};

export const aboutBio = [
  "I'm a Frontend Developer and Cloud Engineer based in Accra, Ghana. I build responsive, accessible web applications with React, Next.js, TypeScript and Tailwind CSS, from marketing sites to full role-based dashboards.",
  "On the cloud side, I design serverless and containerized solutions on AWS, with CI/CD pipelines powered by Docker, Terraform and GitHub Actions. My background in IT audit and GRC means I build with security, compliance and reliability in mind from day one.",
  "Most recently, I've stepped into product management as Product Manager at TYP, turning the needs of schools, students and tutors into clear requirements and well-planned releases, backed by a Diploma in Product Management.",
];

export const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/services", label: "Services" },
  { path: "/resume", label: "Resume" },
  { path: "/certifications", label: "Certifications" },
  { path: "/contact", label: "Contact" },
];

export const stats = [
  { label: "Featured Projects", value: 7 },
  { label: "Years of Experience", value: 5 },
  { label: "AWS Certifications", value: 2 },
];

export const skillGroups = [
  {
    category: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "ReactJS", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS EC2 / S3 / Lambda", "VPC & IAM", "CloudFormation", "CloudWatch / CloudTrail", "ECS / EKS", "Route 53 / CloudFront", "Terraform", "GitHub Actions"],
  },
  {
    category: "Product Management",
    skills: ["Product Strategy", "Requirements Gathering", "User Research & Feedback", "Roadmapping & Prioritisation", "Release Planning", "Cross-functional Collaboration"],
  },
  {
    category: "Containerization",
    skills: ["Docker", "Kubernetes"],
  },
  {
    category: "Databases",
    skills: ["MySQL", "Relational Modelling", "Query Optimization"],
  },
  {
    category: "GRC & Audit",
    skills: ["ITGC Testing", "SOX Compliance", "PCI DSS", "Risk Assessment", "Third-Party Risk Management"],
  },
  {
    category: "Other Skills",
    skills: ["Microsoft Office", "Data Annotation", "Data Entry", "Digital Marketing", "Customer Service", "Digital Skills"],
  },
];

export const projects = [
  {
    title: "TYP: Testing Your Preparedness",
    subtitle: "Multi-Tenant Exam-Prep & Course Marketplace Platform",
    tagline: "Exam-Prep Platform",
    url: "https://testingyourpreparedness.com",
    label: "testingyourpreparedness.com",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    description:
      "Built and styled the frontend across the public site and 5 role dashboards (Super Admin, Content Admin, School Admin, Student, Tutor) using a shared component system.",
    bullets: [
      "Built the full exam-taking interface: countdown timer, question navigation, submission flow, and a results dashboard with score, rank, and percentile breakdowns.",
      "Built multi-step onboarding wizards for schools, students, and tutors, plus a course marketplace with catalog browsing, filtering, and purchase flow.",
    ],
    status: "Live",
  },
  {
    title: "Africa Web3 Institute",
    subtitle: "Pan-African Web3 Policy Think Tank Website",
    tagline: "Web3 Policy Think Tank",
    url: "https://www.africaweb3institute.org",
    label: "africaweb3institute.org",
    stack: ["React", "Vite", "Tailwind CSS", "React Router", "Framer Motion"],
    description:
      "The official website of a pan-African public policy think tank driving blockchain innovation, digital asset policy and Web3 research across 18+ African nations.",
    bullets: [
      "Built the core pages that form the foundation of the site with React, Vite and Tailwind CSS.",
      "Manage the website environments across Vercel and Namecheap, including deployments, domain and DNS settings.",
      "Handle all hosting and application configuration to keep the production environment secure and reliable.",
    ],
    status: "Live",
  },
  {
    title: "BestMart",
    subtitle: "Multi-Vendor E-Commerce Marketplace",
    tagline: "E-Commerce Marketplace",
    url: "https://bestmart-one.vercel.app",
    label: "bestmart-one.vercel.app",
    stack: ["React", "Vite", "React Router", "Context API", "Tailwind CSS"],
    description:
      "A client-only React SPA marketplace (buyer storefront and seller dashboard) simulating persistent accounts and orders with Context API and localStorage.",
    bullets: [
      "Designed a dual-sided auth system for buyers and sellers with real login/logout, password verification, and session restoration across visits.",
      "Built a seller dashboard with product CRUD, a 10-photo gallery upload, ad campaign management, and order tracking, verified with Playwright test suites.",
    ],
    status: "Live",
  },
  {
    title: "Winners Family School",
    subtitle: "K12 School Website",
    tagline: "School Website",
    url: "https://winnersfamilyschool.com",
    label: "winnersfamilyschool.com",
    stack: ["React", "TypeScript", "Vite", "React Router"],
    description:
      "A responsive, multi-page website (10+ routes) for a K12 school with a token-driven design system for visual consistency.",
    bullets: [
      "Built an interactive photo gallery with category filtering, a keyboard-navigable lightbox, and staggered entrance animations across 25+ images.",
      "Implemented a mailto-based admissions form, multi-level dropdown navigation, and accessibility support (reduced motion, focus states, ARIA labeling).",
    ],
    status: "Live",
  },
];

export const cloudProjects = [
  {
    title: "Text-to-Speech (TTS) Application",
    date: "September 2025",
    stack: ["AWS Polly", "Lambda", "Boto3", "S3"],
    bullets: [
      "Designed and implemented a serverless text-to-speech system using AWS Polly and Boto3, improving accessibility and cutting content creation time by 40%.",
      "Configured Amazon S3 for secure audio storage and global access scalability.",
      "Streamlined text-to-audio processing workflows with AWS Lambda, cutting manual handling effort by 60%.",
    ],
  },
  {
    title: "Secure File Upload & Audit Logging",
    date: "August 2025",
    stack: ["AWS S3", "KMS", "CloudTrail", "CloudWatch", "Lambda"],
    bullets: [
      "Developed a secure file upload and audit trail solution using AWS S3 and KMS encryption, ensuring 99% data confidentiality and full traceability.",
      "Enforced least privilege access by configuring IAM roles and S3 bucket policies aligned with compliance standards.",
      "Integrated CloudTrail, CloudWatch, and SNS for real-time monitoring and automated compliance alerts.",
    ],
  },
  {
    title: "DevOps Integration with Containerization",
    date: "July 2025",
    stack: ["Kubernetes", "Docker", "ECS", "CodePipeline"],
    bullets: [
      "Engineered a Kubernetes-based container orchestration platform, achieving 99.9% uptime with zero-downtime deployments.",
      "Built CI/CD pipelines using Docker, ECS, and CodePipeline, accelerating deployment cycles by 60%.",
      "Containerized and deployed applications on AWS ECS with ALB and CloudWatch, improving delivery efficiency by 50%.",
    ],
  },
];

export const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    period: "Sep 2017 - Nov 2021",
    place: "University of Ghana, Accra, Ghana",
  },
];

export const experience = [
  {
    type: "cloud",
    role: "Technical Operations & Content Systems Lead",
    period: "May 2026",
    current: true,
    place: "Africa Web3 Institute, Ghana",
    url: "https://www.africaweb3institute.org",
    bullets: [
      "Manage and monitor the organization's hosting, email, website, and technical environments to ensure reliable operations.",
      "Support frontend and backend development, software hosting, and continuous website enhancements.",
    ],
  },
  {
    type: "product",
    role: "Product Manager",
    period: "Jan 2026",
    current: true,
    place: "TYP (Testing Your Preparedness)",
    url: "https://testingyourpreparedness.com",
    bullets: [
      "Turn the needs of schools, students and tutors into clear product requirements across 5 user roles: Super Admin, Content Admin, School Admin, Student and Tutor.",
      "Prioritise the product backlog and plan releases so the most valuable features ship first.",
      "Work closely with engineering to deliver features, and build frontend features myself with Next.js, TypeScript and Tailwind CSS.",
      "Gather and analyse user feedback to decide what to improve next.",
    ],
  },
  {
    type: "cloud",
    role: "Cloud Engineer",
    period: "Jun 2025 - Oct 2025 · 5 mos",
    place: "Azubi Africa",
    bullets: [
      "Completed a 5-month AWS Cloud program focused on Terraform, Docker, and DevOps tools, delivering Infrastructure as Code (IaC) solutions for real-world projects.",
      "Partnered with engineering teams to simulate real-world DevOps scenarios, enhancing automation and deployment accuracy.",
    ],
  },
  {
    type: "engineering",
    role: "Frontend Developer",
    period: "May 2025 - Jul 2025 · 3 mos",
    place: "Touch Stack Technologies, Accra",
    bullets: [
      "Refactored ReactJS components, reducing page load times by 20% and improving app responsiveness.",
      "Partnered with UI/UX and backend teams to deliver new features ahead of schedule and optimize API integration for smoother user interaction.",
    ],
  },
  {
    type: "marketing",
    role: "Digital Marketing",
    period: "Nov 2024 - Apr 2025 · 6 mos",
    place: "Incas Diagnostics, Greater Accra Region, Ghana",
    bullets: [
      "Produced targeted digital content, including infographics, video editing, flyers, and articles, that boosted social media engagement by 25% and expanded campaign visibility across health initiatives.",
    ],
  },
  {
    type: "engineering",
    role: "Frontend Developer",
    period: "May 2023 - Oct 2024 · 1 yr 6 mos",
    place: "LabanexIT, Accra",
    bullets: [
      "Built and maintained frontend features as part of the engineering team, contributing to ongoing product development.",
    ],
  },
  {
    type: "marketing",
    role: "Executive Sales Representative",
    period: "Dec 2022 - Mar 2025 · 2 yrs 4 mos",
    place: "Onlineafrica, Greater Accra Region, Ghana",
    bullets: [
      "Managed social media campaigns, growing audience reach by 30%.",
      "Guided and onboarded 50+ vendors, improving platform adoption and customer retention through personalized support.",
    ],
  },
  {
    type: "grc",
    role: "IT Auditor & Compliance Analyst",
    period: "Oct 2021 - Sep 2024 · 3 yrs",
    place: "YesYouCan CyberSecure, Texas, United States",
    bullets: [
      "Acquired hands-on experience in cybersecurity fundamentals and GRC frameworks, building expertise in governance, risk, and compliance strategies.",
      "Conducted IT audit practices, including SOX compliance and testing of ITGC controls to ensure adherence to regulatory standards.",
      "Performed risk assessments and third-party risk management, and executed hashing/encryption testing and PCI DSS compliance protocols.",
    ],
  },
  {
    type: "cloud",
    role: "Information Technology Specialist",
    period: "Nov 2021 - Oct 2022 · 1 yr",
    place: "Ghana Revenue Authority, Accra Metropolitan District, Ghana",
    bullets: [
      "Troubleshot and optimized the GITMIS system operations, reducing recurring technical support requests by 20% and resolving network issues to ensure smooth daily performance.",
    ],
  },
];

export const certifications = [
  {
    name: "AWS Certified Solutions Architect Associate",
    issuer: "Amazon Web Services (AWS)",
    url: "https://www.credly.com/badges/6114757e-fb6d-43e5-883e-f5de7b4d5cd2/public_url",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    url: "https://www.credly.com/badges/cde63883-62ae-43dd-aaa4-5287a678398e/public_url",
  },
  {
    name: "Diploma in Product Management",
    issuer: "Alison",
    url: "https://alison.com/verify/1cfd7a2070",
  },
  { name: "Cybersecurity GRC-IT Audit Certification", issuer: "" },
  { name: "Software Development", issuer: "Amalitech" },
  { name: "Essentials of Prompt Engineering", issuer: "" },
  { name: "Exploring AI", issuer: "" },
];

export const services = [
  {
    id: "frontend",
    icon: "code",
    title: "Frontend Development",
    tagline: "Fast, accessible, responsive web experiences",
    description:
      "Building responsive, accessible web applications with React, Next.js, TypeScript, and Tailwind CSS, from marketing sites to full role-based dashboards.",
    included: [
      "Responsive multi-page websites",
      "Role-based dashboards & admin panels",
      "Multi-step forms & onboarding wizards",
      "Reusable component & design systems",
      "Accessibility: ARIA, focus states, reduced motion",
      "Performance optimisation & refactoring",
      "Automated UI testing with Playwright",
      "API integration with backend teams",
    ],
    tools: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "Vite", "React Router", "Bootstrap", "Playwright"],
    metric: { value: "20%", label: "faster page loads after refactoring React components" },
    proof: "Built TYP, Africa Web3 Institute, BestMart and Winners Family School, all live in production.",
  },
  {
    id: "cloud",
    icon: "cloud",
    title: "Cloud & DevOps",
    tagline: "Scalable, automated infrastructure on AWS",
    description:
      "Designing serverless and containerized solutions on AWS, including Lambda, S3, ECS/EKS, and CI/CD pipelines with Docker, Terraform, and GitHub Actions.",
    included: [
      "Serverless architectures with Lambda & S3",
      "Container orchestration with ECS, EKS & Kubernetes",
      "CI/CD pipelines with CodePipeline & GitHub Actions",
      "Infrastructure as Code with Terraform & CloudFormation",
      "Networking & access: VPC, IAM, Route 53, CloudFront",
      "Monitoring & alerting with CloudWatch, CloudTrail & SNS",
      "Encrypted storage with S3 & KMS",
      "Zero-downtime deployment strategies",
    ],
    tools: ["AWS Lambda", "S3", "EC2", "ECS / EKS", "Kubernetes", "Docker", "Terraform", "CloudFormation", "GitHub Actions", "CloudWatch"],
    metric: { value: "99.9%", label: "uptime on a Kubernetes platform with zero-downtime deploys" },
    proof: "Delivered serverless, secure-storage and containerized DevOps projects on AWS.",
  },
  {
    id: "product",
    icon: "product",
    title: "Product Management",
    tagline: "From user needs to shipped features",
    description:
      "Turning user needs into clear requirements, prioritised roadmaps and well-planned releases, working hand in hand with engineering to ship products people actually use.",
    included: [
      "Product discovery & user research",
      "Requirements & user stories",
      "Roadmapping & backlog prioritisation",
      "Release planning",
      "Designing for multiple user roles",
      "Collaboration with engineering & design",
      "User feedback loops & iteration",
      "Hands-on frontend delivery when needed",
    ],
    tools: ["Product Strategy", "Requirements Gathering", "User Stories", "Roadmapping", "Prioritisation", "Release Planning", "User Feedback", "Next.js"],
    metric: { value: "5", label: "user roles shaped into one product at TYP" },
    proof: "Product Manager at TYP (Testing Your Preparedness), with a Diploma in Product Management from Alison.",
  },
  {
    id: "grc",
    icon: "shield",
    title: "GRC & IT Audit",
    tagline: "Security, compliance and risk you can trust",
    description:
      "Conducting ITGC testing, SOX and PCI DSS compliance reviews, risk assessments, and third-party risk management for regulated environments.",
    included: [
      "IT General Controls (ITGC) testing",
      "SOX compliance reviews",
      "PCI DSS compliance assessments",
      "Risk assessments & risk registers",
      "Third-party / vendor risk management",
      "Hashing & encryption testing",
      "IAM least-privilege & access reviews",
      "Audit logging & traceability setup",
    ],
    tools: ["SOX", "PCI DSS", "ITGC", "Risk Assessment", "TPRM", "AWS IAM", "KMS", "CloudTrail"],
    metric: { value: "3 yrs", label: "hands-on IT audit & compliance experience" },
    proof: "Served as IT Auditor & Compliance Analyst at YesYouCan CyberSecure.",
  },
  {
    id: "marketing",
    icon: "marketing",
    title: "Digital Marketing",
    tagline: "Content that grows engagement and reach",
    description:
      "Producing targeted digital content and campaigns, including infographics, video editing, and social strategy, to grow engagement and visibility.",
    included: [
      "Infographics & flyer design",
      "Video editing for social media",
      "Articles & written content",
      "Social media campaign management",
      "Audience growth strategy",
      "Vendor & customer onboarding support",
    ],
    tools: ["Infographics", "Flyers", "Video Editing", "Articles", "Social Campaigns"],
    metric: { value: "25%", label: "boost in social media engagement for health campaigns" },
    proof: "Grew audience reach by 30% at Onlineafrica and onboarded 50+ vendors.",
  },
];

export const processSteps = [
  { title: "Discover", description: "We talk through your goals, users and constraints so I understand exactly what success looks like." },
  { title: "Plan & Design", description: "I map out the architecture, components or controls and agree a clear scope and timeline with you." },
  { title: "Build & Test", description: "I build in small iterations with regular check-ins, testing along the way for quality and accessibility." },
  { title: "Launch & Support", description: "I deploy, monitor and hand over documentation, then stay available for improvements after launch." },
];
