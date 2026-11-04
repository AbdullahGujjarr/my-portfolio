export const pulse = {
  name: "Pulse",
  year: "2026",
  tagline: "Blogs, news, social and live multiplayer games on one platform.",
  summary:
    "Most communities are split across a blog, a news site, a social app and a game. Pulse puts them behind one account and one feed. Writers, reporters, creators and gamers each get publishing tools built for their role, and everyone can read, comment and play across the whole platform.",
  link: "https://pulse-4mcr.onrender.com/",
  stats: [
    { value: "4", label: "Publishing roles" },
    { value: "8", label: "News categories" },
    { value: "1v1", label: "Real-time matches" },
    { value: "PWA", label: "Installable app" },
  ],
  screens: [
    {
      src: "/images/pulse/home.webp",
      path: "/",
      label: "Feed",
      caption: "Home feed with content filters, a live game card and weekly trending posts.",
      alt: "Pulse home feed showing the Read, Share, Play hero, feed filters and trending list",
    },
    {
      src: "/images/pulse/roles.webp",
      path: "/register",
      label: "Roles",
      caption: "Sign-up starts with a role, which decides what each person can publish.",
      alt: "Pulse sign-up step offering Blogger, News Reporter, Content Creator and Gamer roles",
    },
    {
      src: "/images/pulse/game.webp",
      path: "/games",
      label: "Game",
      caption: "Memory Match Duel: flip two cards per turn with a 15 second clock.",
      alt: "Pulse Memory Match Duel page in dark mode with the rules and card preview",
    },
    {
      src: "/images/pulse/post.webp",
      path: "/post",
      label: "Article",
      caption: "Long-form reading view for Markdown posts with cover images.",
      alt: "Pulse blog article page in dark mode with a mountain lake cover image",
    },
    {
      src: "/images/pulse/explore.webp",
      path: "/explore",
      label: "Explore",
      caption: "Search, popular topics and news browsing by category.",
      alt: "Pulse explore page in dark mode with search, topic tags and news categories",
    },
    {
      src: "/images/pulse/profile.webp",
      path: "/u/demo_blogger",
      label: "Profile",
      caption: "Public profiles with follows, liked posts and game stats.",
      alt: "Pulse user profile with cover photo, follow button and post tabs",
    },
  ],
  mobile: {
    src: "/images/pulse/mobile.webp",
    alt: "Pulse home feed on a phone with the install prompt and bottom navigation",
  },
  features: [
    {
      title: "Role-based publishing",
      text: "Bloggers, news reporters, content creators and gamers each get their own tools, chosen at sign-up.",
    },
    {
      title: "Rich content",
      text: "Markdown blogs with covers and tags, news with categories and sources, and social posts with up to 4 photos.",
    },
    {
      title: "Memory Match Duel",
      text: "A live 1v1 game: challenge a friend, get matched or beat the bot. Turns are timed, and three missed turns forfeit.",
    },
    {
      title: "Ranked leaderboard",
      text: "Gamer accounts earn an Elo rating from ranked quick matches and climb a global leaderboard.",
    },
    {
      title: "Discovery",
      text: "A filtered feed, weekly trending posts, popular topics, search and news across 8 categories.",
    },
    {
      title: "Live notifications",
      text: "Pushed over WebSockets, so alerts arrive without a page refresh.",
    },
    {
      title: "Complete accounts",
      text: "Registration, login, password reset, follows, likes, comments and public profiles.",
    },
    {
      title: "Installable PWA",
      text: "Adds to the home screen with app shortcuts, mobile navigation and light and dark themes.",
    },
  ],
  stack: [
    "React",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "MongoDB",
    "Socket.IO",
    "Axios",
    "Cloudinary",
    "PWA",
    "Render",
  ],
  engineering: [
    "Socket.IO handles real-time events alongside a REST API.",
    "Helmet sets a strict Content Security Policy and hardened security headers.",
    "Vendor code ships in separate chunks, and a service worker makes the app installable.",
  ],
};

export const projects = [
  {
    name: "Finance Tracker",
    year: "Apr 2025",
    image: "/images/projects/finance.webp",
    description:
      "A personal finance dashboard for transactions, budgets and categories, with analytics on income, expenses and monthly trends.",
    tags: ["Full Stack", "Analytics", "Dashboards"],
    link: null,
  },
  {
    name: "Social Media App",
    year: "Jan 2025",
    image: "/images/projects/social.webp",
    description:
      "A Twitter-style social app with sign-in, a posts feed, likes, comments and a news sidebar.",
    tags: ["Next.js", "React", "Firebase"],
    link: "https://x-next-three.vercel.app/",
  },
  {
    name: "Sleep Tracker",
    year: "May 2024",
    image: "/images/projects/sleep.webp",
    description:
      "A health app that helps people monitor their sleep patterns and build better rest habits.",
    tags: ["Next.js", "React", "Clerk"],
    link: "https://sleep-tracker-opal.vercel.app/",
  },
  {
    name: "Pro-Estate",
    year: "Mar 2024",
    image: "/images/projects/estate.webp",
    description:
      "A MERN real estate marketplace with property search, listings for sale and rent, and user accounts.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    link: "https://pro-estate.onrender.com/",
  },
];
