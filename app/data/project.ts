export type ProjectImage = {
  src?: string; file: string; alt: string; width: number; height: number; caption: string;
};
export type Project = {
  slug: string; number: string; name: string; category: string; description: string;
  overview: string; liveUrl: string; accessNote?: string; evidence: string;
  features?: string[]; role?: string; responsibilities?: string[]; implementation?: string;
  challenges?: { challenge: string; solution: string }[]; technologies?: string[];
  images: ProjectImage[];
};
// Add src only after the approved screenshot is present in public/.
// Optional sections remain hidden until confirmed content is supplied.
export const projects: Project[] = [
  {
    slug: "retrkit", number: "01", name: "RetrKit", category: "Project management",
    description: "An agile workspace with a board-based view of tasks and project progress.",
    overview: "The supplied screenshot shows an Agile Board organized into workflow columns and swimlanes. Task cards display status, priority, and task type, with controls for sprint and release filtering.",
    liveUrl: "https://retrkit.app/en/p/87b131b3-8b75-43eb-ab3e-7f3ce383c645/board",
    accessNote: "Sign-in required. The linked board is not publicly accessible.",
    evidence: "Product details are based on the supplied board screenshot. Private functionality has not been independently verified.",
    features: ["Workflow columns and swimlanes", "Task cards with status, priority, and type", "Sprint and release filter controls"],
    images: [{ src: "/projects/retrkit/board-desktop.png", file: "/projects/retrkit/board-desktop.png", alt: "RetrKit Agile Board with workflow columns, swimlanes, and task cards", width: 1907, height: 917, caption: "Agile Board / Desktop view" }],
  },
  {
    slug: "empire-of-gold", number: "02", name: "Empire of Gold", category: "Precious metals / Commerce",
    description: "A precious-metals platform presenting gold prices, product collections, and investment information in Egypt.",
    overview: "The public website brings precious-metal pricing and a product catalogue into one experience. Its homepage presents gold and silver price information, price charts, and featured products. The shop includes search, category filters, sorting, and product detail links.",
    liveUrl: "https://empireofgold.co/",
    evidence: "Based on the public homepage and shop, reviewed on 3 December 2026, and the supplied homepage screenshot. Visible product capabilities do not imply personal authorship.",
    features: ["Gold and silver price displays and trend charts", "Product listings with search, filters, and sorting", "English and Arabic language controls", "Investment information and contact options"],
    images: [
      { src: "/projects/empire-of-gold/home-desktop.png", file: "/projects/empire-of-gold/home-desktop.png", alt: "Empire of Gold homepage with gold price ticker and a precious-metals price chart", width: 1917, height: 937, caption: "Homepage / Desktop view" },
      { src: "/projects/empire-of-gold/dashboard-desktop.png", file: "/projects/empire-of-gold/dashboard-desktop.png", alt: "Empire of Gold overview dashboard showing product totals and live gold and silver market prices", width: 1908, height: 940, caption: "Overview dashboard / Desktop view" },
    ],
  },
  {
    slug: "79pay", number: "03", name: "79Pay Trading Platform", category: "Trading / UAT",
    description: "A trading platform presented through its UAT sign-in environment.",
    overview: "79Pay is presented here as a trading platform based on the supplied project brief. The provided link points to a UAT login page; authenticated workflows and business capabilities are not documented in this case study.",
    liveUrl: "https://trade-uat.79-pay.com/login?reason=session_expired",
    accessNote: "UAT environment / Sign-in required. Availability may vary.",
    evidence: "Based on the supplied project name and UAT URL. No authenticated functionality, technology stack, or implementation is claimed.",
    images: [{ src: "/projects/79pay/dashboard-desktop.png", file: "/projects/79pay/dashboard-desktop.png", alt: "Trading overview dashboard showing product totals and live gold and silver market prices", width: 1908, height: 940, caption: "Trading dashboard / Desktop view" }],
  },
];
