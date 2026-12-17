// Each project needs a folder in public/images/<slug>/ with one WebP per screen (1536 x 738).
export const projects = [
  {
    slug: "paisabachao",
    name: "PaisaBachao",
    category: "Personal and shared finance",
    tagline: "Your money, your control, your savings.",
    summary:
      "A finance app for one person or a household of up to four. It combines a cash book with budgets, analytics, receipt scanning and savings goals, and shared budgets update live for everyone in them.",
    link: "https://paisabachao.onrender.com/",
    source: "https://github.com/AbdullahGujjarr/Paisa_Bachao",
    screens: [
      {
        file: "dashboard",
        path: "/dashboard",
        label: "Dashboard",
        caption: "Balance, safe daily spend and month-end forecast at a glance. Shown with sample data.",
        alt: "PaisaBachao dashboard with available balance, monthly income and spending, and forecast cards",
      },
      {
        file: "analytics",
        path: "/analytics",
        label: "Analytics",
        caption: "Income and spending charts for any period. Shown with sample data.",
        alt: "PaisaBachao analytics page with income and expense charts",
      },
      {
        file: "budgets",
        path: "/budgets",
        label: "Budgets",
        caption: "Budgets with a daily allowance and alerts at 50%, 75% and 90%. Shown with sample data.",
        alt: "PaisaBachao budgets page with progress bars for each budget",
      },
      {
        file: "cashbook",
        path: "/cashbook",
        label: "Cash Book",
        caption: "Every transaction with categories, wallets, search and filters. Shown with sample data.",
        alt: "PaisaBachao cash book listing income and expense transactions",
      },
      {
        file: "goals",
        path: "/goals",
        label: "Savings goals",
        caption: "Set a target and a deadline, then watch it fill. Shown with sample data.",
        alt: "PaisaBachao savings goals with progress towards each target",
      },
      {
        file: "assistant",
        path: "/assistant",
        label: "Assistant",
        caption: "Ask questions about spending and get answers from your own numbers. Shown with sample data.",
        alt: "PaisaBachao assistant answering where most of the money goes",
      },
    ],
    features: [
      {
        title: "Receipt scanning",
        text: "Photos and PDFs become an editable table. Nothing is saved until you confirm it.",
      },
      {
        title: "Shared budgets",
        text: "Up to four people, with live updates, an activity log and who-owes-whom settlement.",
      },
      {
        title: "Forecasts",
        text: "Month-end prediction, a safe daily limit and alerts for unusual spending.",
      },
      {
        title: "Reports",
        text: "PDF, Excel and CSV exports, plus monthly statements with a running balance.",
      },
    ],
    stack: ["Next.js", "React", "MongoDB", "Socket.IO", "Auth.js", "Gemini", "Tailwind CSS", "PWA"],
  },
  {
    slug: "faceattend",
    name: "FaceAttend",
    category: "Face recognition attendance",
    tagline: "Attendance that takes itself, one glance at a time.",
    summary:
      "Point a camera at the class and every recognised student is marked present. It handles several faces in one frame and tells look-alikes apart. When it isn't sure, it says so instead of guessing.",
    link: "https://faceattend-p61b.onrender.com/",
    source: "https://github.com/AbdullahGujjarr/Student-Face-Recognition-Attendence-System",
    screens: [
      {
        file: "home",
        path: "/",
        label: "Home",
        caption: "The public landing page, with an illustration of two students being recognised.",
        alt: "FaceAttend landing page with the headline Attendance that takes itself, one glance at a time",
      },
      {
        file: "dashboard",
        path: "/dashboard",
        label: "Dashboard",
        caption: "Who is present and absent today. Shown with sample students.",
        alt: "FaceAttend dashboard with student, present, absent and registered face counts",
      },
      {
        file: "students",
        path: "/students",
        label: "Students",
        caption: "Manage students and register their faces. Shown with sample students.",
        alt: "FaceAttend student list with roll numbers, departments and face registration status",
      },
      {
        file: "records",
        path: "/attendance",
        label: "Records",
        caption: "Attendance for any date, manual marking and CSV export. Shown with sample students.",
        alt: "FaceAttend attendance records with date filter, search and export button",
      },
    ],
    features: [
      {
        title: "Whole groups at once",
        text: "Each face in the frame gets its own name, roll number and department.",
      },
      {
        title: "Look-alike safe",
        text: "A name appears only when the match is strong and clearly better than the next closest.",
      },
      {
        title: "Web and desktop",
        text: "Runs in any browser with a camera, or as a Windows app sharing the same online data.",
      },
      {
        title: "Private by design",
        text: "Admin sign-in and row-level security protect student records and face photos.",
      },
    ],
    stack: ["Python", "Flask", "OpenCV", "YuNet", "SFace", "Supabase", "PostgreSQL", "Tkinter"],
  },
  {
    slug: "brainbrand",
    name: "Brain Brand",
    category: "AI storytelling",
    tagline: "You write a few lines. A whole cast answers.",
    summary:
      "An interactive story engine where you direct a full cast of AI characters. Each one has their own motives, power, reputation and relationships, and every scene changes them.",
    link: "https://brain-brand.onrender.com/",
    source: "https://github.com/AbdullahGujjarr/brain-brand",
    screens: [
      {
        file: "story",
        path: "/story",
        label: "Story",
        caption: "Scenes mix narration and dialogue, with a live power ranking of the cast.",
        alt: "Brain Brand story page with character dialogue and a power ranking sidebar",
      },
      {
        file: "character",
        path: "/story",
        label: "Character file",
        caption: "Tap any character to see their power, reputation, motives and voice.",
        alt: "Brain Brand character file showing power, reputation and personality",
      },
      {
        file: "new",
        path: "/new",
        label: "New story",
        caption: "Start from a few lines, pick a genre and choose how much the AI can add.",
        alt: "Brain Brand new story form with a prompt box, genres and AI freedom options",
      },
      {
        file: "signin",
        path: "/",
        label: "Sign in",
        caption: "Sign in with Google or with email and password.",
        alt: "Brain Brand sign-in page",
      },
    ],
    features: [
      {
        title: "Direct or play",
        text: "Guide the scene while the AI plays everyone, or speak as one character yourself.",
      },
      {
        title: "A cast that remembers",
        text: "Bonds, rivalries and injuries carry forward, with memory for long stories.",
      },
      {
        title: "Automatic chapters",
        text: "Long chapters close at a turning point and end with a recap.",
      },
      {
        title: "Rewrite anything",
        text: "Edit a line or retry a scene, and changes to the characters are undone with it.",
      },
    ],
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Gemini API", "Google OAuth", "PWA"],
  },
  {
    slug: "builderpath",
    name: "BuilderPath",
    category: "Learning platform",
    tagline: "Learn to build real apps in your own VS Code.",
    summary:
      "A project-based course platform that takes developers from an empty folder to a running full stack app. Every chapter gives the exact commands and code, then explains why it was done that way.",
    link: "https://learn-mern-seven.vercel.app/",
    source: "https://github.com/AbdullahGujjarr/learn-mern",
    screens: [
      {
        file: "home",
        path: "/",
        label: "Home",
        caption: "The landing page introduces the file-by-file approach.",
        alt: "BuilderPath landing page with the headline Learn to build real apps in your own VS Code",
      },
      {
        file: "courses",
        path: "/courses",
        label: "Courses",
        caption: "Complete projects with level, length, stack and progress.",
        alt: "BuilderPath course catalog with progress bars",
      },
      {
        file: "chapter",
        path: "/learn/mern-chat/client-base",
        label: "Chapter",
        caption: "Each chapter lists every command and file, with a plain-English explanation.",
        alt: "BuilderPath chapter page with terminal command and code blocks",
      },
      {
        file: "dashboard",
        path: "/dashboard",
        label: "Dashboard",
        caption: "Progress is saved per learner, with one click to continue.",
        alt: "BuilderPath learner dashboard with completed chapters and course progress",
      },
    ],
    features: [
      {
        title: "Three full courses",
        text: "MERN authentication, real-time chat and an AI chatbot, across 35 chapters.",
      },
      {
        title: "Progress tracking",
        text: "Chapters unlock in order, and learners pick up exactly where they left off.",
      },
      {
        title: "Built for AI assistants",
        text: "An OAuth-protected MCP server lets assistants read chapters and mark progress.",
      },
      {
        title: "Fast and secure",
        text: "Server-side rendering, with row-level security on every learner's data.",
      },
    ],
    stack: ["React 19", "TypeScript", "TanStack Start", "Supabase", "PostgreSQL", "Tailwind CSS", "Zod", "MCP"],
  },
].map((project) => ({
  ...project,
  screens: project.screens.map((screen) => ({
    ...screen,
    src: `/images/${project.slug}/${screen.file}.webp`,
  })),
}));
