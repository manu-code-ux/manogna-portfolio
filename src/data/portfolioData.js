/**
 * Single source of truth for Gadde Manogna's portfolio content.
 * Tip: Update the `contact` links below with your personal email,
 * LinkedIn profile URL, and GitHub profile URL before publishing.
 */

export const PROFILE = {
  firstName: 'Gadde',
  lastName: 'Manogna',
  fullName: 'Gadde Manogna',
  monogram: 'GM',
  role: 'Aspiring Data Analyst',
  degreeShort: 'B.Tech – AIML',
  college: 'PBR VITS Engineering & Autonomous College',
  photoUrl: '/profile.jpg',
  resumeUrl: '/Gadde_Manogna_Resume.pdf',
  resumeFileName: 'Gadde_Manogna_Resume.pdf',
  heroIntro:
    'I am a B.Tech AIML student at PBR VITS Engineering & Autonomous College, taking my first thoughtful steps into data analytics. I enjoy exploring how raw data can be organized, questioned, and shaped into clear, meaningful insights.',
  heroNote: 'Learning one dataset, query, and chart at a time.',
  aboutLead:
    'Turning curiosity about patterns and numbers into clear, thoughtful stories.',
  aboutParagraphs: [
    'As a beginner in data analytics pursuing my B.Tech in Artificial Intelligence & Machine Learning at PBR VITS Engineering & Autonomous College, I am drawn to the quiet craft of understanding data — asking careful questions, checking details, and learning how information supports everyday decisions.',
    'My academic background has given me a starting point to explore both Natural Language Processing and Machine Learning through hands-on projects. Right now, I am intentionally focusing on strong core fundamentals across Python, SQL, Excel, and Power BI before rushing ahead.',
    'I believe every confident analyst starts as a curious learner. This portfolio is a living reflection of where I am today — the concepts I am practicing, the projects I have built while learning, and the steady path I am carving into the field of data analytics.',
  ],
  guidingPrinciples: [
    {
      index: '01',
      title: 'Curiosity First',
      text: 'Approaching every problem with honest questions and a genuine desire to understand what the data is saying.',
    },
    {
      index: '02',
      title: 'Strong Fundamentals',
      text: 'Focusing steadily on core tools — Python, SQL, Excel, and Power BI — so every next step rests on solid ground.',
    },
    {
      index: '03',
      title: 'Learning by Building',
      text: 'Turning classroom theory into practical projects that connect code, structure, and clear human understanding.',
    },
  ],
  contact: {
    email: 'your-email@example.com',
    linkedinUrl: 'https://www.linkedin.com/',
    linkedinLabel: 'linkedin.com/in/your-profile',
    githubUrl: 'https://github.com/',
    githubLabel: 'github.com/your-username',
  },
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

export const EDUCATION = {
  degree: 'B.Tech – AIML',
  degreeFull: 'Bachelor of Technology in Artificial Intelligence & Machine Learning',
  institution: 'PBR VITS Engineering & Autonomous College',
  status: 'Undergraduate Degree',
  overview:
    'Building a foundational understanding of artificial intelligence, machine learning, programming logic, and analytical thinking — shaping the curiosity that led me toward data analytics.',
  focusAreas: [
    'Artificial Intelligence & Machine Learning Fundamentals',
    'Natural Language Processing Concepts',
    'Structured Problem Solving & Data Reasoning',
    'Full-Stack Application Foundations',
  ],
}

export const SKILLS = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming & Analysis',
    status: 'Currently Learning',
    stage: 'Building Core Foundations',
    summary:
      'Practicing Python basics, clean logic, and beginner-friendly ways to read, organize, and work with structured data.',
    focusTopics: ['Core syntax & data types', 'Loops, functions & logic', 'Introductory data handling'],
    symbol: 'Py',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Databases & Querying',
    status: 'Currently Learning',
    stage: 'Building Core Foundations',
    summary:
      'Learning how relational tables store information and how thoughtful queries retrieve, filter, and summarize meaningful records.',
    focusTopics: ['SELECT & filtering clauses', 'Sorting & grouping basics', 'Understanding table joins'],
    symbol: 'SQ',
  },
  {
    id: 'excel',
    name: 'Excel',
    category: 'Spreadsheets & Organization',
    status: 'Currently Learning',
    stage: 'Building Core Foundations',
    summary:
      'Exploring spreadsheet workflows for organizing raw rows cleanly, applying core formulas, and presenting readable summaries.',
    focusTopics: ['Formulas & functions', 'Sorting & filtering data', 'Simple visual charts'],
    symbol: 'Xl',
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    category: 'Data Visualization',
    status: 'Currently Learning',
    stage: 'Building Core Foundations',
    summary:
      'Getting familiar with turning organized datasets into clean, interactive visual reports that are easy to read at a glance.',
    focusTopics: ['Importing structured data', 'Basic report layouts', 'Clear visual storytelling'],
    symbol: 'BI',
  },
]

export const PROJECTS = [
  {
    id: 'code-comment-generator',
    number: '01',
    title: 'Code Comment Generator',
    subtitle: 'NLP & Full Stack Project',
    tags: ['NLP', 'Full Stack'],
    theme: 'code',
    summary:
      'A full-stack project exploring Natural Language Processing to automatically generate clear, human-readable comments for source code.',
    description:
      'This project brings together Natural Language Processing and full-stack development to make code easier to read and understand. By pairing an NLP-driven comment generation concept with an approachable web interface, the project focuses on turning raw code snippets into helpful plain-language explanations.',
    highlights: [
      'Explores how Natural Language Processing can interpret code structure and intent.',
      'Connects backend processing with a clean full-stack user interface for interactive input.',
      'Strengthened my interest in combining practical logic with clear human-readable output.',
    ],
    learningTakeaway:
      'Deepened my understanding of how NLP concepts move from an idea to a usable full-stack application.',
  },
  {
    id: 'loan-approval-prediction',
    number: '02',
    title: 'Loan Approval Prediction',
    subtitle: 'Machine Learning Project',
    tags: ['Machine Learning'],
    theme: 'loan',
    summary:
      'A machine learning project focused on analyzing applicant details to predict loan approval outcomes in a structured, data-driven way.',
    description:
      'This project explores how supervised machine learning can support everyday decision-making scenarios. Working with structured applicant attributes, it walks through the essentials of organizing data, preparing meaningful inputs, and modeling binary loan approval predictions.',
    highlights: [
      'Applies foundational machine learning classification concepts to a real-world inspired scenario.',
      'Emphasizes careful handling of structured data fields before making predictions.',
      'Helped bridge my AIML coursework with my growing interest in practical data analytics.',
    ],
    learningTakeaway:
      'Built confidence in thinking systematically about structured features, data quality, and clear outcomes.',
  },
]
