export interface InfoCard {
  label: string;
  value: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  contribution?: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  technologies: string[];
  features: string[];
  highlight?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface InternshipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  duration: string;
  summary: string;
  outcomes: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade?: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialType: string;
  note: string;
}

export const SITE_CONFIG = {
  name: "Pavan Sai Polaboina",
  initials: "PS",
  headline: "Computer Science Graduate | Full-Stack Development | Data Analytics | AI & ML",
  heroIntro:
    "I'm a Computer Science Engineering graduate passionate about building practical applications, exploring data analytics, and developing technology-driven solutions. I enjoy learning new technologies and transforming ideas into useful real-world projects.",
  animatedInterests: [
    "Full-Stack Development",
    "Data Analytics",
    "Python & SQL",
    "Artificial Intelligence & Machine Learning",
  ],
  aboutParagraphs: [
    "I'm a recent B.Tech graduate in Computer Science Engineering (AI & ML). I have practical exposure to web development, database management, Python, SQL, Excel, and machine learning concepts through academic projects and internships.",
    "I enjoy solving problems, developing applications, analyzing data, and continuously improving my technical skills.",
  ],
  resumePath: "/resume/Pavan_Sai_Polaboina_Resume.pdf",
  social: {
    github: "https://github.com/PAVAN3002",
    linkedin: "https://linkedin.com/in/pavan-sai-polaboina/",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "pavansaipolaboina@gmail.com",
    location: "Warangal, Telangana, India",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export const ABOUT_CARDS: InfoCard[] = [
  {
    label: "Degree",
    value: "B.Tech – Computer Science Engineering (AI & ML)",
  },
  {
    label: "College",
    value: "Balaji Institute of Technology & Science",
  },
  {
    label: "Graduation",
    value: "2026",
  },
  {
    label: "CGPA",
    value: "7.18 / 10",
  },
  {
    label: "Location",
    value: "Warangal, Telangana, India",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages used across coursework, problem solving, and application development.",
    skills: ["Python", "Java", "C", "JavaScript", "PHP"],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Responsive UI design, semantic markup, interactive layouts, and component workflows.",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Server-side routing, form handling, authentication flows, and RESTful API integration.",
    skills: ["Node.js", "Express.js", "PHP"],
  },
  {
    id: "database",
    title: "Database",
    description: "Schema design, relational queries, joins, aggregations, and document store exposure.",
    skills: ["MySQL", "SQL", "MongoDB"],
  },
  {
    id: "analytics",
    title: "Data Analytics",
    description: "Data cleaning, exploratory trend analysis, KPI reporting, and interactive Excel dashboards.",
    skills: [
      "Microsoft Excel",
      "PivotTables",
      "VLOOKUP / XLOOKUP",
      "SUMIFS",
      "KPI Reporting",
      "Data Visualization",
    ],
  },
  {
    id: "aiml",
    title: "AI & ML",
    description: "Foundational machine learning workflows, text preprocessing, and NLP classification.",
    skills: [
      "Machine Learning Fundamentals",
      "Deep Learning Fundamentals",
      "Natural Language Processing",
      "Text Classification",
      "Data Preprocessing",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Version control, local development environments, and database administration utilities.",
    skills: ["Git", "GitHub", "VS Code", "MySQL Workbench", "Eclipse"],
  },
  {
    id: "networking",
    title: "Networking & IT",
    description: "Foundational networking protocols, troubleshooting, and Cisco coursework concepts.",
    skills: [
      "TCP/IP",
      "DNS",
      "DHCP",
      "Windows Troubleshooting",
      "CCNA Course Concepts",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "smart-hostel-management",
    title: "Smart Hostel Management System",
    category: "Full-Stack Web · Major Project",
    subtitle: "Major Project · Frontend Development",
    contribution: "Frontend Development",
    shortDescription:
      "A web-based hostel management application featuring role-based login for administrators, students, and principals.",
    fullDescription:
      "Built as a major academic project, the Smart Hostel Management System streamlines daily hostel administration across three distinct roles—administrators, students, and principals. My primary contribution focused on frontend development, building clean interfaces for room allocation, attendance, complaint tracking, notifications, and report exports.",
    thumbnail: "/images/projects/hostel-management.svg",
    technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    features: [
      "Role-based authentication for administrators, students, and principals.",
      "Student profile and room allocation management.",
      "Attendance and complaint tracking workflows.",
      "System notifications for announcements and updates.",
      "Admin dashboard with Excel and PDF report export.",
    ],
    githubUrl: "https://github.com/PAVAN3002/Smart-Hostel-Management-System",
    liveUrl: "https://hostelmanagementsystem.gt.tc/?i=1",
  },
  {
    id: "food-waste-management",
    title: "Food Waste Management System",
    category: "Full-Stack Web · Academic Mini Project",
    subtitle: "Academic Mini Project",
    shortDescription:
      "A web application designed to support food donation management and reduce food wastage.",
    fullDescription:
      "Developed as an academic mini project to connect surplus food donors with distribution workflows. Built with a Node.js and Express.js backend connected to a MySQL database, covering authentication, donation lifecycle tracking, and administrative oversight.",
    thumbnail: "/images/projects/food-waste.svg",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MySQL"],
    features: [
      "User registration and secure login flow.",
      "Food donation listing and status management.",
      "Admin dashboard for monitoring donations and users.",
      "User profile management interface.",
      "MySQL relational database integration.",
    ],
  },
  {
    id: "sales-analysis-dashboard",
    title: "Sales Analysis Dashboard",
    category: "Data Analytics · Excel BI",
    subtitle: "Zomato Food-Order Dataset Analysis",
    shortDescription:
      "An interactive sales analysis dashboard designed to analyze business performance through dynamic KPIs and visual reports.",
    fullDescription:
      "Created an interactive Microsoft Excel dashboard analyzing a 280-record Zomato food-order dataset across states, cities, dates, categories, prices, and customer ratings. Structured PivotTables, PivotCharts, and dynamic slicers to uncover monthly, quarterly, weekly, and regional sales trends.",
    thumbnail: "/images/projects/sales-dashboard.svg",
    technologies: ["Microsoft Excel", "PivotTables", "PivotCharts", "Slicers"],
    features: [
      "Total sales value, order count, and average order value KPIs.",
      "Average rating analysis across categories and regions.",
      "Monthly, quarterly, and weekly trend breakdowns.",
      "State-wise and city-level performance comparisons.",
      "Interactive slicers and dynamic KPI summary cards.",
    ],
    highlight: "280-Record Dataset Analyzed",
  },
  {
    id: "spam-email-classification",
    title: "Spam Email Classification",
    category: "AI & NLP · Internship Project",
    subtitle: "AICTE Foundations of AI Internship Project",
    shortDescription:
      "A machine learning project that classifies spam and legitimate emails using natural language processing techniques.",
    fullDescription:
      "Built during the Edunet Foundation AICTE Foundations of AI internship, this project applies NLP preprocessing and supervised machine learning to automatically detect unsolicited spam messages from legitimate emails, achieving 95% classification accuracy during evaluation.",
    thumbnail: "/images/projects/spam-classification.svg",
    technologies: ["Python", "Machine Learning", "NLP", "Text Classification"],
    features: [
      "Text cleaning, tokenization, and preprocessing pipeline.",
      "Feature extraction for email text representation.",
      "Supervised classification distinguishing spam vs. legitimate emails.",
      "Evaluated model performance with 95% accuracy achieved during the project.",
    ],
    highlight: "95% Project Accuracy",
  },
  {
    id: "image-steganography",
    title: "Image Steganography-Based Secure Data Handling",
    category: "Cybersecurity · Internship Project",
    subtitle: "AICTE Cyber Security Internship Project",
    shortDescription:
      "An academic internship project exploring secure data handling through image steganography techniques.",
    fullDescription:
      "Completed during the Edunet Foundation AICTE Cyber Security internship, this project investigates how sensitive text payloads can be concealed within digital cover images using Python and steganography principles to support confidential data transmission.",
    thumbnail: "/images/projects/image-steganography.svg",
    technologies: ["Python", "Cybersecurity Concepts"],
    features: [
      "Conceals confidential payloads inside cover image pixel data.",
      "Supports encoding and extraction workflows for hidden messages.",
      "Preserves visual similarity between original and stego images.",
      "Explores practical confidentiality principles in cybersecurity.",
    ],
  },
];

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: "edunet-ai",
    role: "AI Intern (AICTE Foundations of AI)",
    organization: "Edunet Foundation",
    period: "April–May 2025",
    duration: "4 Weeks",
    summary:
      "Completed an intensive 4-week AICTE-aligned AI internship focused on applied Natural Language Processing and supervised learning.",
    outcomes: [
      "Built an NLP-based Spam Email Classification model achieving 95% accuracy on project evaluation.",
      "Applied text preprocessing, feature extraction, and classification evaluation techniques in Python.",
      "Strengthened foundational understanding of machine learning pipelines and model validation.",
    ],
    tags: ["Python", "NLP", "Machine Learning", "95% Accuracy"],
  },
  {
    id: "edunet-cybersecurity",
    role: "Cybersecurity Intern (AICTE Cyber Security)",
    organization: "Edunet Foundation",
    period: "January 2025",
    duration: "6 Weeks",
    summary:
      "Completed a 6-week virtual internship focused on cybersecurity fundamentals and secure data handling mechanisms.",
    outcomes: [
      "Developed an Image Steganography-Based Secure Data Handling project using Python.",
      "Explored confidentiality concepts, covert data embedding, and secure information extraction.",
      "Practiced structured problem-solving around practical cybersecurity threats and safeguards.",
    ],
    tags: ["Python", "Cybersecurity", "Steganography", "Data Security"],
  },
  {
    id: "eduskills-aiml",
    role: "AI & ML Virtual Intern",
    organization: "EduSkills – Google Developers",
    period: "October–December 2024",
    duration: "Virtual Internship",
    summary:
      "Completed the Google Developers supported AI & ML virtual internship program covering end-to-end machine learning foundations.",
    outcomes: [
      "Studied supervised and unsupervised Machine Learning concepts and workflow fundamentals.",
      "Worked hands-on with real-world datasets, data cleaning, and preprocessing pipelines.",
      "Gained practical exposure to model training concepts and analytical evaluation.",
    ],
    tags: ["AI & ML", "Data Preprocessing", "Real-World Datasets"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "btech",
    degree: "B.Tech – Computer Science Engineering (AI & ML)",
    institution: "Balaji Institute of Technology & Science, Telangana",
    period: "2023 – 2026",
    grade: "CGPA: 7.18 / 10",
    details:
      "Focused on Artificial Intelligence, Machine Learning, Data Analytics, Database Management Systems, and Full-Stack Web Development.",
  },
  {
    id: "diploma",
    degree: "Diploma – Electrical & Electronics Engineering",
    institution: "Balaji Institute of Technology & Science, Narsampet",
    period: "2019 – 2022",
    details:
      "Built strong analytical engineering fundamentals, circuit logic, and technical troubleshooting skills.",
  },
  {
    id: "ssc",
    degree: "SSC (Secondary School Certificate)",
    institution: "ZPHS Dharmaram",
    period: "2019",
    details: "Completed secondary schooling with foundational mathematics and science coursework.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cisco-itn",
    title: "Introduction to Networks",
    issuer: "Cisco Networking Academy",
    credentialType: "Course Completion Certificate",
    note: "Course completion certificate covering TCP/IP, IP addressing, Ethernet, and foundational network architecture (not a full professional CCNA certification).",
  },
  {
    id: "cisco-srwe",
    title: "Switching, Routing & Wireless Essentials",
    issuer: "Cisco Networking Academy",
    credentialType: "Course Completion Certificate",
    note: "Course completion certificate covering VLANs, switching concepts, routing basics, DNS/DHCP, and wireless fundamentals (not a full professional CCNA certification).",
  },
  {
    id: "edunet-certs",
    title: "AI & Cybersecurity Internships",
    issuer: "Edunet Foundation (AICTE)",
    credentialType: "Internship Completion Certificates",
    note: "Completed project-based AICTE internships in Foundations of AI (4 weeks) and Cyber Security (6 weeks).",
  },
  {
    id: "eduskills-cert",
    title: "AI & ML Virtual Internship Program",
    issuer: "EduSkills Foundation (Google Developers)",
    credentialType: "Internship Completion Certificate",
    note: "Completed virtual training and dataset-driven exercises in Artificial Intelligence and Machine Learning.",
  },
];
