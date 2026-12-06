export type SkillCategory = 'all' | 'programming' | 'frontend' | 'database-tools';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  context: string;
  logoSrc?: string;
  logoAlt?: string;
  logoDarkBg?: boolean;
}

export type ProjectScreenMode = 'auth' | 'student' | 'admin' | 'database';

export interface ProjectScreenSpec {
  id: string;
  mode: ProjectScreenMode;
  label: string;
  title: string;
  summary: string;
}

export const PERSONAL_INFO = {
  brandName: 'Jan Lawrence Grumo',
  fullName: 'Jan Lawrence F. Grumo',
  professionalTitle: 'Aspiring IT Professional | BSIT Student',
  headline: "Hi, I'm Jan Lawrence F. Grumo.",
  location: 'Cagayan de Oro City, Misamis Oriental, Philippines',
  shortLocation: 'Cagayan de Oro, PH',
  email: 'grumolawrence@gmail.com',
  githubHandle: 'github.com/grumolawrence-hash',
  githubUrl: 'https://github.com/grumolawrence-hash',
  portraitSrc: '/assets/aistudio/Young_Man_Navy_Polo_Portrait_Cutout_23b91ec9.png',
  resumePdfSrc: '/assets/aistudio/JAN_LAWRENCE_GRUMO_adc7983d.pdf',
  resumeDownloadName: 'JAN LAWRENCE GRUMO.pdf',
  shortIntro:
    "I'm a BSIT student who enjoys exploring technology and learning new things. I like working on projects, trying different tools, and improving my coding skills. I'm still learning and growing, but I'm always willing to take on new challenges and gain experience. I hope to use what I learn to create useful things that can make everyday tasks easier.",
};

export const HERO_HIGHLIGHTS = [
  { label: 'Degree Program', value: 'BS in Information Technology' },
  { label: 'University', value: 'USTP · 2026–2027' },
  { label: 'Featured Project', value: 'ScholarTrackJava' },
  { label: 'Location', value: 'Cagayan de Oro City, PH' },
];

export const ABOUT_DATA = {
  intro:
    "I'm a Bachelor of Science in Information Technology student who enjoys learning about technology and discovering how things work. I like creating projects, exploring different tools, and improving my skills through hands-on experience.",
  careerGoal:
    'My goal is to become a skilled IT professional, gain real-world experience, and create useful applications that can help people with their everyday tasks.',
  interests: [
    'Exploring new technologies',
    'Web and software development',
    'Designing user interfaces',
    'Coding and problem-solving',
  ],
  technicalInterests: [
    'Java programming',
    'Python programming',
    'Frontend development',
    'Database management',
    'UI/UX design',
  ],
  personalStrengths: [
    'Willingness to learn',
    'Patience',
    'Creativity',
    'Problem-solving',
    'Adaptability',
  ],
};

export const SKILL_CATEGORIES: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'programming', label: 'Programming' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'database-tools', label: 'Database & Tools' },
];

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    id: 'java',
    name: 'Java',
    category: 'programming',
    categoryLabel: 'Programming Language',
    context: 'Object-oriented desktop systems, Java Swing interfaces, and JDBC connectivity.',
    logoSrc: '/assets/aistudio/OIP_6f803626.jpg',
    logoAlt: 'Java programming language logo',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    categoryLabel: 'Programming Language',
    context: 'Problem-solving scripts, foundational programming exercises, and logic building.',
    logoSrc: '/assets/aistudio/OIP__1__226ddc4f.jpg',
    logoAlt: 'Python programming language logo',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    context: 'Semantic document structure, accessible forms, and clean web page layouts.',
    logoSrc: '/assets/aistudio/945d8320b2991e7345ea0dda5ee1b6bb_0b239966.jpg',
    logoAlt: 'HTML5 logo',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    context: 'Responsive layouts, typography alignment, spacing systems, and visual styling.',
    logoSrc: '/assets/aistudio/OIP__2__91b9213f.jpg',
    logoAlt: 'CSS logo',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    categoryLabel: 'Frontend Development',
    context: 'Interactive DOM updates, client-side validation, and responsive interface logic.',
    logoSrc: '/assets/aistudio/OIP__3__c9a76859.jpg',
    logoAlt: 'JavaScript logo',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database-tools',
    categoryLabel: 'Database',
    context: 'Relational schema design, SQL queries, and Java JDBC application persistence.',
    logoSrc: '/assets/aistudio/image_4dd28da4.png',
    logoAlt: 'MySQL logo',
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'database-tools',
    categoryLabel: 'Development Tool',
    context: 'Primary code editor for writing, debugging, and organizing Java and web projects.',
    logoSrc: '/assets/aistudio/image_7b26e1c0.png',
    logoAlt: 'Visual Studio Code logo',
    logoDarkBg: true,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'database-tools',
    categoryLabel: 'Version Control',
    context: 'Source code hosting, repository management, and project collaboration.',
    logoSrc: '/assets/aistudio/image_6f24bd0c.png',
    logoAlt: 'GitHub logo',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'database-tools',
    categoryLabel: 'UI/UX Design',
    context: 'Wireframing user flows, interface mockups, and layout planning before coding.',
    logoSrc: '/assets/aistudio/image_1d1745eb.png',
    logoAlt: 'Figma logo',
  },
];

export const FEATURED_PROJECT = {
  title: 'ScholarTrackJava',
  subtitle: 'Java Desktop Application',
  role: 'Student Developer',
  roleDetails:
    'I worked on developing the system, designing the user interface, connecting the database, and building features for managing scholarship applications.',
  description:
    'A Java desktop application designed to make scholarship applications easier to manage for students and administrators.',
  purpose:
    'The purpose of this system is to help students find scholarship opportunities, submit applications, and organize their required documents. It also helps administrators manage scholarship information and student applications.',
  technologies: ['Java', 'Java Swing', 'MySQL', 'JDBC', 'Visual Studio Code'],
  features: [
    'Student and administrator login',
    'Scholarship information management',
    'Student scholarship applications',
    'Document upload',
    'Application management',
    'MySQL database connection',
    'Desktop user interface',
  ],
  challenges:
    'Connecting the Java application to the MySQL database, handling student information, validating login details, and managing document uploads.',
  solutions:
    'Worked on improving database connection handling, login validation, the application process, and document upload validation to make the system more reliable.',
  repoDisplay: 'github.com/grumolawrence-hash/-ScholarTrackJava',
  repoUrl: 'https://github.com/grumolawrence-hash/-ScholarTrackJava',
  liveDemoNote: 'Desktop application — source repository available on GitHub',
};

export const PROJECT_SCREENS: ProjectScreenSpec[] = [
  {
    id: 'login',
    mode: 'auth',
    label: 'Login',
    title: 'ScholarTrack — Student & Admin Sign In',
    summary: 'Dual-role entry screen authenticating Student IDs and Administrator accounts via MySQL.',
  },
  {
    id: 'student-dashboard',
    mode: 'student',
    label: 'Student Dashboard',
    title: 'Student Mode — Overview, QuickStats & Recent Applications',
    summary: 'Tracks available grants, submitted applications, pending items, deadlines, and quick actions.',
  },
  {
    id: 'student-scholarships',
    mode: 'student',
    label: 'Scholarships',
    title: 'Student Mode — Scholarship Listing',
    summary: 'Displays USTP Academic Merit, CHED Tulong Dunong, DOST-SEI, and Alumni Association grants.',
  },
  {
    id: 'student-applications',
    mode: 'student',
    label: 'My Applications',
    title: 'Student Mode — Application History',
    summary: 'Shows submitted applications with application dates, deadlines, review status, and detail view.',
  },
  {
    id: 'student-requirements',
    mode: 'student',
    label: 'Requirements',
    title: 'Student Mode — Requirements Checklist & File Upload',
    summary: 'Tracks upload completion (4/4) for Application Form, Enrollment Certificate, GWA, and Good Moral.',
  },
  {
    id: 'student-deadlines',
    mode: 'student',
    label: 'Deadlines',
    title: 'Student Mode — Deadline Reminders',
    summary: 'Displays upcoming scholarship submission deadlines for active student applications.',
  },
  {
    id: 'student-profile',
    mode: 'student',
    label: 'Student Profile',
    title: 'Student Mode — Student Information',
    summary: 'Shows student ID, BS Information Technology course, year level, and contact email.',
  },
  {
    id: 'admin-dashboard',
    mode: 'admin',
    label: 'Admin Dashboard',
    title: 'Administrator Mode — System Metrics & Recent Activity',
    summary: 'Summarizes total scholarships, student applications, pending reviews, and recent actions.',
  },
  {
    id: 'admin-manage',
    mode: 'admin',
    label: 'Manage Scholarships',
    title: 'Administrator Mode — Scholarship CRUD Management',
    summary: 'Allows administrators to add, edit, or remove scholarship programs and monitor open status.',
  },
  {
    id: 'admin-applications',
    mode: 'admin',
    label: 'Student Applications',
    title: 'Administrator Mode — Application Review & Status Updates',
    summary: 'Filters student submissions by status with controls to view and update review decisions.',
  },
  {
    id: 'admin-reports',
    mode: 'admin',
    label: 'Reports',
    title: 'Administrator Mode — Applications by Status & Scholarship',
    summary: 'Visualizes application distribution across statuses and individual scholarship programs.',
  },
  {
    id: 'admin-profile',
    mode: 'admin',
    label: 'Admin Profile',
    title: 'Administrator Mode — Administrator Information',
    summary: 'Displays administrator ID, Scholarship Office department, contact email, and profile editor.',
  },
  {
    id: 'mysql-schema',
    mode: 'database',
    label: 'MySQL Schema',
    title: 'Database — scholartrack_db (7 InnoDB Tables)',
    summary: 'Relational MySQL database storing users, students, admins, scholarships, applications, and requirements.',
  },
];

export const EDUCATION_DATA = {
  institution: 'University of Science and Technology of Southern Philippines (USTP)',
  shortInstitution: 'USTP',
  degree: 'Bachelor of Science in Information Technology (BSIT)',
  academicYear: '2026–2027',
  location: 'Cagayan de Oro City, Misamis Oriental, Philippines',
  logoSrc: '/assets/aistudio/OIP__4__cd54d5ce.jpg',
  logoAlt: 'University of Science and Technology of Southern Philippines official logo',
  relevantProject: 'ScholarTrackJava — A Java desktop application for managing scholarship applications.',
  projectThumbnailSrc: '/assets/aistudio/USTP_thumbnail_7948a696.png',
  projectThumbnailAlt: 'USTP emblem thumbnail for ScholarTrackJava academic project',
};

export const CONTACT_INTRO =
  "Have a question, project idea, or opportunity? Feel free to reach out. I'm always open to learning, sharing ideas, and connecting with people who are interested in technology.";
