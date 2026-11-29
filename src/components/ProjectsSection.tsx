import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ProjectDetailModal from "./ProjectDetailModal";
import type { ProjectData } from "./ProjectDetailModal";
import { Github, ExternalLink } from "lucide-react";

const projects: ProjectData[] = [
  {
    id: 6,
    title: "SLIoT Challenge 2027 Platform",
    description:
      "The official launch site and full-lifecycle competition platform for Sri Lanka’s national IoT challenge, unifying a Three.js & GSAP showcase with team registration, submission portals, and an organizer admin suite.",
    longDescription:
      "SLIoT Challenge 2027 is the official web platform for Sri Lanka’s national IoT competition, organized by the Department of Computer Science & Engineering at the University of Moratuwa alongside SLT-MOBITEL and IESL. It brings the public launch experience, multi-step team registration, versioned proposal and prototype portals, and organizer operations into one cohesive system.\n\nAs Web Team Lead, I led the platform architecture and built the entire backend using Next.js, TypeScript, SQLite, Drizzle ORM, and Zod. The system pairs an interactive Three.js and GSAP frontend with a stage-aware team portal, direct Google Drive PDF filing, YouTube prototype validation, an organizer dashboard with role-based access control and Google Sheets exports, a reliable transactional email outbox built with React Email, and automated encrypted backups.",
    image: "/projects/sliot-hero.png",
    imagePosition: "top",
    images: [
      "/projects/sliot-hero.png",
      "/projects/sliot-island-map.png",
      "/projects/sliot-register.png",
      "/projects/sliot-timeline.png",
      "/projects/sliot-footer.png"
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "SQLite",
      "Drizzle ORM",
      "Three.js",
      "GSAP",
      "TanStack Table",
      "Zod",
      "React Email",
      "Nodemailer",
      "Google Drive API",
      "Google Sheets API",
      "Cloudflare Turnstile",
      "Cloudflare R2",
      "PM2",
      "Nginx",
      "GitHub Actions"
    ],
    demoUrl: "https://sliot.cse.mrt.ac.lk",
    features: [
      "Dynamic launch site with an interactive Three.js nebula & WebGL hero, GSAP scroll-driven island map and timeline, and live database-synced round countdowns",
      "4-step team registration wizard with category-specific member rules, Cloudflare Turnstile protection, duplicate prevention, and instant team code issuance",
      "Time-gated team portal supporting progress tracking, upload-progress PDF proposal submissions filed directly to Google Drive, and verified YouTube prototype links",
      "Role-based organizer & super-admin dashboard featuring TanStack Table search/filtering, team editing with conflict checks, CSV/Google Sheets exports, and an audit log",
      "Two-step shortlisting and finalist publishing workflows with automatic email outbox retries via React Email and Nodemailer",
      "Automated production deployment on a university Ubuntu VPS using PM2, nginx, continuous SQLite replication, and encrypted Cloudflare R2 backups"
    ],
    challenges:
      "A major engineering challenge was ensuring data consistency and safe concurrency across registration, PDF uploads, and multi-stage judging without sacrificing simplicity. Enforcing database-wide uniqueness during simultaneous team edits, streaming large PDF uploads with progress tracking and post-upload deadline re-checks to Google Drive, and guarding shortlist and finalist publishing inside atomic transactions with single-send email tracking prevented duplicate notifications, version collisions, and accidental mid-round changes."
  },
  {
    id: 10,
    title: "Tarragon Leisure",
    description:
      "A tour operator website for international travellers that pairs Sri Lanka tour, destination and transfer pages with search-focused content, AI-readable business data and direct WhatsApp and email enquiries.",
    longDescription:
      "Tarragon Leisure is a Sri Lanka tour operator whose website needs to turn international travellers into enquiries. The new site replaces an older WordPress install that struggled to compete in search and lacked structured tour and destination pages. It presents 6 tours, 12 destinations, fixed-price transfers and 17 blog posts that lead readers towards enquiring.\n\nTogether with one other team member, I built it using Next.js, React, TypeScript and Tailwind CSS, with statically generated pages and Motion animations. We shared the SEO and marketing work: UK-market keyword research, structured data, redirects from the old WordPress addresses, MDX blog content, AI-readable resources and PostHog conversion tracking. Contact form enquiries are emailed through Resend.",
    image: "/projects/tarragon-home-hero.png",
    imagePosition: "left",
    images: [
      "/projects/tarragon-home-hero.png",
      "/projects/tarragon-home-experiences.png",
      "/projects/tarragon-home-tours.png",
      "/projects/tarragon-transfers.png"
    ],
    tags: [
      "Next.js",
      "SEO",
      "GEO",
      "Content Marketing",
      "TypeScript",
      "PostHog",
      "React",
      "Tailwind CSS",
      "Motion",
      "MDX",
      "JSON-LD",
      "Resend",
      "Vercel"
    ],
    demoUrl: "https://www.tarragonleisure.com",
    features: [
      "Technical SEO with JSON-LD structured data, canonical and social metadata, a dynamic sitemap and 16 permanent redirects from old WordPress addresses",
      "Content strategy backed by UK-market keyword research, with 17 blog posts that link readers to related tours and WhatsApp enquiries",
      "AI search optimisation with machine-readable business, service and FAQ data intended for assistants such as ChatGPT, Perplexity and Gemini",
      "Conversion paths through a floating WhatsApp button, blog call-to-action banners, a timed transfer pricing popup and an emailed contact form",
      "PostHog tracking for pageviews and seven conversion events, alongside Vercel Analytics and Speed Insights for performance monitoring",
      "Detailed tour, destination and fixed-price transfer pages with day-by-day itineraries, photo galleries and scroll-driven Motion animations"
    ],
    challenges:
      "The main difficulty was keeping business details consistent across web pages, search-engine structured data and the files read by AI assistants. We drew the homepage questions, structured data and AI-readable endpoints from one shared data source. This avoids maintaining the same facts by hand in several places and keeps those outputs from drifting apart."
  },
  {
    id: 5,
    title: "MoraSpirit Certificate & Verification System",
    description:
      "A split-architecture platform for issuing verifiable one-page PDF service letters with embedded QR codes, pairing an authenticated admin portal with a separate public verification app.",
    longDescription:
      "MoraSpirit needed a tamper-resistant way to issue official Certificate of Employment service letters to volunteers while letting anyone confirm a letter's authenticity in seconds. Because printed letters are easy to forge and formatting dozens of letters manually is error-prone, this system embeds a unique QR code into every generated PDF that links to live database records—showing whether a certificate is active or revoked without exposing private letter contents.\n\nBuilt as a Turborepo monorepo with Next.js, TypeScript, Prisma, and MySQL, the platform separates into two independent apps sharing one database schema, Handlebars template engine, and Zod validation layer. The admin portal runs in Docker on a VPS with Auth.js authentication, Excel/CSV bulk imports, headless Chromium PDF rendering via Puppeteer, and Inngest background jobs for bulk ZIP exports. The lightweight public verification app deploys separately on Vercel with read-only database access and Upstash Redis rate limiting.",
    image: "/projects/moraspirit-home.png",
    imagePosition: "left",
    images: [
      "/projects/moraspirit-home.png",
      "/projects/moraspirit-certificates.png",
      "/projects/moraspirit-issue.png",
      "/projects/moraspirit-bulk-import.png",
      "/projects/moraspirit-templates.png"
    ],
    tags: ["Next.js", "TypeScript", "Prisma", "MySQL", "Puppeteer", "Inngest"],
    githubUrl: "https://github.com/moraspirit/Service-Letter-Generator",
    features: [
      "Split-app Turborepo architecture separating the internal admin portal from the public verification site while sharing templates, validation, and UI components",
      "Versioned Handlebars letter templates with dynamic Zod-validated forms, automated pronoun/date formatting, and per-letter layout spacing controls",
      "Secure Puppeteer & pdf-lib PDF pipeline that renders self-contained letters offline and enforces a strict one-page layout before issuance",
      "Complete certificate lifecycle management (issue, edit, revoke, restore) backed by an automatic audit history log",
      "Bulk Excel and CSV spreadsheet importer with duplicate detection, inline row error fixing, and background-processed ZIP exports via Inngest",
      "Fast public QR verification portal with read-only database permissions and Upstash Redis rate limiting"
    ],
    challenges:
      "A key architectural challenge was keeping public verification fast and tamper-proof even if the PDF-generating server goes down, without risking accidental layout drift or over-privileged database access. Deploying the admin portal (Docker on a VPS) and the public verifier (Vercel) independently over a shared MySQL database with separate read-write and read-only credentials removed runtime coupling, while a single shared Handlebars renderer and automated page-bounds checks with Puppeteer and pdf-lib ensure every letter fits cleanly on one page before it is issued."
  },
  {
    id: 7,
    title: "SpiritX 2.0 Platform",
    description:
      "An inter-university sports-innovation hackathon platform built for MoraSpirit 360 and the University of Moratuwa, combining an interactive 3D showcase, team registration, submission portals, and an organizer dashboard.",
    longDescription:
      "SpiritX 2.0 is a nationwide inter-university sports-innovation hackathon platform built for MoraSpirit 360 and the University of Moratuwa. It replaces disconnected static pages and generic forms with a cohesive event showcase, bot-protected team registration, private team-code submission portals for proposals and prototypes, and an organizer operations console.\n\nAs Technical Team Lead, I built the React and TypeScript frontend UI/UX, connected the participant and admin interfaces to the FastAPI, MySQL, and Redis backend, and owned backend deployment using Docker, Nginx, and GitHub Actions. Throughout the competition, I also monitored live operations and rolled out stage-by-stage updates for registration, proposal rounds, templates, and announcements.",
    image: "/projects/spiritx-hero.png",
    imagePosition: "top",
    images: [
      "/projects/spiritx-hero.png",
      "/projects/spiritx-timeline.png",
      "/projects/spiritx-register-cta.png",
      "/projects/spiritx-register-wizard.png"
    ],
    tags: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "Motion",
      "FastAPI",
      "MySQL",
      "Redis",
      "Google Drive API",
      "Cloudflare Turnstile",
      "Docker",
      "Nginx",
      "GitHub Actions",
      "Vercel"
    ],
    demoUrl: "https://spiritx.moraspirit.com",
    features: [
      "Led frontend architecture and UI/UX across the 3D Three.js & Motion event showcase, scroll-pinned timeline, gallery, and matching organizer dashboard",
      "Built and connected the 4-step team registration wizard and private team-code submission portal to FastAPI endpoints with Cloudflare Turnstile and server-mapped field validation",
      "Integrated multi-round proposal PDF uploads (validated and stored in Google Drive) alongside GitHub and YouTube prototype submissions and email confirmations",
      "Containerized and deployed the FastAPI, Nginx, and Redis backend stack to a Linux VPS via GitHub Actions multi-architecture builds with automated health-check rollbacks",
      "Managed live competition operations throughout the event—monitoring email/submission health and shipping timeline, template, and portal updates across rounds"
    ],
    challenges:
      "Coordinating a split deployment—hosting the media-rich React SPA on Vercel while running the FastAPI, Nginx, and Redis backend in Docker on a resource-constrained VPS—required preserving strict security, real-IP rate limiting behind Cloudflare, and 52 MB PDF upload limits without cross-origin friction. Pairing native multi-platform Docker builds and automated rollback checks in GitHub Actions with progressive 3D/video fallbacks on mobile kept deployments reliable and the user experience smooth under live hackathon traffic."
  },
  {
    id: 8,
    title: "M-Society: Operation Shift Breach",
    description:
      "An intentionally vulnerable Next.js Capture-The-Flag web application built for a beginner cybersecurity awareness workshop, teaching OSINT password profiling and automated brute-force testing with THC-Hydra.",
    longDescription:
      "M-Society: Operation Shift Breach is an educational Capture-The-Flag web platform designed for a two-hour beginner cybersecurity awareness session. Rather than relying on static slides or cloud hosts that block automated security tools, it provides a self-hosted corporate portal where participants practice a complete offensive workflow safely on organizer-owned infrastructure.\n\nParticipants start at a terminal-style mission briefing, analyze a leaked chat artifact for OSINT clues, generate a targeted wordlist, and run automated login attacks against the target portal using THC-Hydra to recover the challenge flag. Built with Next.js, TypeScript, Tailwind CSS, and Three.js WebGL shaders, the app runs database-free on AWS EC2 with PM2 and Nginx—and was stress-tested with k6 to handle 20+ concurrent attackers during the live workshop.",
    image: "/projects/ctf-briefing-home.png",
    imagePosition: "left",
    images: [
      "/projects/ctf-briefing-home.png",
      "/projects/ctf-shift-login.png",
      "/projects/ctf-success-flag.png"
    ],
    tags: [
      "Cybersecurity",
      "OSINT",
      "THC-Hydra",
      "Web Security",
      "Next.js",
      "TypeScript",
      "k6",
      "Tailwind CSS",
      "Three.js",
      "WebGL",
      "AWS EC2",
      "PM2",
      "Nginx"
    ],
    githubUrl: "https://github.com/DN-75/25-batch-ctf.git",
    features: [
      "Terminal-style mission briefing with downloadable leaked WhatsApp chat artifact for beginner OSINT clue gathering",
      "Full-viewport Three.js WebGL dot-matrix login portal deliberately omitting rate limits and CAPTCHA for hands-on brute-force training",
      "Multi-format authentication API supporting JSON and form-encoded payloads so browser logins and THC-Hydra CLI attacks hit the exact same code path",
      "Server-side cookie-gated post-exploit dashboard featuring one-click flag copying and security remediation takeaways",
      "Ramping k6 load-testing suite simulating 20 concurrent brute-force attackers to validate AWS EC2, PM2, and Nginx stability before the session"
    ],
    challenges:
      "Supporting live workshop attacks from 20+ participants simultaneously required bypassing both cloud bot-filtering and tool-level HTTP quirks. Hosting on AWS EC2 behind Nginx avoided automatic cloud throttling, while returning structured HTTP 200 failure responses instead of HTTP 401 prevented THC-Hydra from misidentifying form authentication as Basic Auth and aborting mid-attack—verified beforehand using a custom k6 load test under p95 latency and error-rate budgets."
  },
  {
    id: 9,
    title: "Kandypack Rail & Road Logistics",
    description:
      "A database-driven rail-and-road supply chain distribution platform built by a 5-member team, featuring automated train capacity allocation, fleet rostering, role-based access control, and management reporting.",
    longDescription:
      "Kandypack is a full-lifecycle rail-and-road supply chain distribution platform built as a 5-member Database Systems group project at the University of Moratuwa for a mid-sized FMCG scenario connecting six cities. Replacing manual spreadsheet workflows, it handles 7-day advance order placement, train cargo booking with multi-trip overflow splitting, station store receiving, last-mile truck and crew scheduling, and management reporting with CSV/PDF exports.\n\nWithin the team, I built the application foundation and core order workflow—including staff authentication, 5-role access control, MySQL integration on Aiven, and the transactional train-capacity booking procedure—alongside leading pull request reviews for functional correctness. I also containerized the Next.js app with Docker, deployed it to AWS EC2 behind Caddy with automatic HTTPS, and set up the GitHub Actions CI/CD pipeline pushing to GHCR with automated SSH rollbacks on failed health checks.",
    image: "/projects/kandypack-login.png",
    imagePosition: "top",
    images: [
      "/projects/kandypack-login.png",
      "/projects/kandypack-orders.png",
      "/projects/kandypack-train-schedule.png",
      "/projects/kandypack-users.png"
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "MySQL",
      "Aiven",
      "Upstash Redis",
      "Docker",
      "Tailwind CSS",
      "Vitest",
      "jsPDF",
      "AWS EC2",
      "Caddy",
      "GitHub Actions",
      "GHCR"
    ],
    githubUrl: "https://github.com/DB-Group-17/Kandypack-Web.git",
    features: [
      "5-role access control and store-scoped workflows spanning Order Entry Clerks, Logistics Managers, Store Managers, Fleet Supervisors, and System Administrators",
      "Database-enforced train capacity booking with automatic multi-trip overflow splitting, 7-day advance lead-time rules, and order status tracking",
      "Last-mile truck and crew scheduling with live conflict checks, consecutive-trip rules, and weekly working-hour caps for drivers and assistants",
      "Six SQL-view management reports cached with Upstash Redis, complete with on-demand CSV and jsPDF exports",
      "Trigger-driven audit trail, Vitest test suite against real MySQL, and containerized AWS EC2 deployment with Caddy HTTPS and GHCR CI/CD rollbacks"
    ],
    challenges:
      "Enforcing strict logistics invariants in MySQL stored procedures and triggers alongside connection pooling required careful transaction design. Avoiding implicit commits inside multi-trip capacity loops, locking parent fleet and crew records in a fixed order to prevent deadlocks, resetting pooled session context cleanly, and separating Docker build-time dependencies from runtime secrets kept concurrent bookings, audit logs, and automated deployments reliable."
  },
  {
    id: 11,
    title: "CSE Hit The Grounds",
    description:
      "The official website for the Computer Science and Engineering department’s annual cricket tournament, bringing together company team registration, scorer and administrator tools, and a live public tournament centre.",
    longDescription:
      "CSE Hit The Grounds is the annual cricket tournament of the University of Moratuwa’s Department of Computer Science and Engineering, bringing university and industry teams together. Its website handles company registration, team rosters and match scoring in one place, avoiding scattered spreadsheets and emails, while spectators follow fixtures, standings, the knockout bracket and player leaderboards.\n\nThis was my first PHP project, built as part of a team of 12 using Laravel, Livewire, Blade, Tailwind CSS and Three.js. I worked on the UI and UX, moved repeated markup into reusable Blade components that receive data from each view, and built an interactive 3D scene that adapts to the visitor’s device and motion preferences.",
    image: "/projects/hit-the-grounds-home.png",
    imagePosition: "left",
    images: [
      "/projects/hit-the-grounds-home.png",
      "/projects/hit-the-grounds-bracket.png",
      "/projects/hit-the-grounds-awards-trophies.png",
      "/projects/hit-the-grounds-awards-players.png"
    ],
    tags: [
      "Laravel",
      "PHP",
      "Three.js",
      "Blade",
      "Livewire",
      "Tailwind CSS",
      "daisyUI",
      "GSAP",
      "SQLite",
      "WebGL",
      "Cloudflare Turnstile"
    ],
    demoUrl: "https://htg.cse.uom.lk",
    features: [
      "Built reusable Blade components that take data from each view, so repeated interface sections can be changed in one place",
      "Built an interactive Three.js scene and compressed its oversized 3D models, making a real difference to how quickly the page felt",
      "Added off-screen animation pausing, reduced-motion support and a flat fallback for devices that cannot run WebGL",
      "Passwordless company portal with emailed one-time codes, Cloudflare Turnstile protection, team rosters, player photos, captain selection and roster locking",
      "Draft, review and publish scoring workflow that recalculates group standings, net run rate and player leaderboards from published records",
      "Public tournament centre with fixtures, points tables, knockout bracket and player statistics that refresh when new results are published"
    ],
    challenges:
      "The 3D models I started with were far too large and made the page slow to load, and the scene also had to suit different devices and people. Compressing the models made the page feel noticeably quicker. Pausing the animation off screen, respecting reduced-motion settings and adding a flat fallback taught me to treat performance and accessibility as part of UI work."
  },
  {
    id: 2,
    title: "Trinity Showdown Dashboard",
    description: "A registration and tournament dashboard for the Trinity Showdown e-sports event organized by the Rotaract Club of University of Moratuwa, featuring a live countdown, game categories, and dynamic team listings.",
    longDescription: "Trinity Showdown Dashboard is a custom-built web application for the Trinity Showdown e-sports tournament organized by the Rotaract Club of University of Moratuwa. It features a live countdown timer to the event, lists the tournament game categories, and showcases registered teams in real-time.\n\nTo keep operations lightweight, team registration is handled via Google Forms, and registered team data (names and logos) is dynamically fetched from a Google Sheet. The application is built with React, Tailwind CSS, and TypeScript, and is deployed on Vercel.",
    image: "/projects/project2.png",
    images: ["/projects/project2.png"],
    tags: ["React", "TailwindCSS", "TypeScript", "Google Sheets API"],
    demoUrl: "https://trinity-showdown.vercel.app/",
    githubUrl: "https://github.com/DN-75/Bolt-site-2",
    features: [
      "Live event countdown timer",
      "Showcase of tournament game categories",
      "Dynamic fetching and rendering of registered teams & logos from Google Sheets",
      "Seamless integration with Google Forms for registrations",
      "Optimized production build deployed on Vercel"
    ]
  },
  {
    id: 4,
    title: "ExpertConnect",
    description: "A full-stack professional consultation booking platform connecting users with verified industry experts.",
    longDescription: "ExpertConnect is a mentorship and consultation marketplace designed to solve the difficulty of finding trusted professional guidance. It provides a complete workflow for three user types: consultation seekers, professional experts, and administrators.\n\nMy primary contribution focused on designing the database architecture, implementing robust backend API routes, and establishing a secure system architecture. I worked extensively on Supabase authentication, role-based access control, relational data modeling (handling users, bookings, and reviews), and ensuring data integrity during the booking workflows.",
    image: "/projects/expertconnect-hero.png",
    images: [
      "/projects/expertconnect-hero.png",
      "/projects/expertconnect-contact.png",
      "/projects/expertconnect-about.png",
      "/projects/expertconnect-login.png",
      "/projects/expertconnect-register-step1.png",
      "/projects/expertconnect-register-step2.png",
      "/projects/expertconnect-register-step3.png"
    ],
    tags: ["Next.js", "Supabase", "PostgreSQL", "TypeScript", "Zod", "Playwright"],
    githubUrl: "https://github.com/DN-75/Kraken-CA1.git",
    features: [
      "Designed and implemented relational database schema using Supabase PostgreSQL",
      "Built secure backend API routes for booking, payments, and reviews",
      "Established role-based access control (RBAC) and routing middleware",
      "Implemented booking validation logic preventing duplicate or invalid reservations",
      "Created verification workflows for admin approval of experts"
    ],
    challenges: "Designing the database architecture required careful planning to maintain consistency between user identities, professional profiles, and availability slots. The booking system was a particular challenge, as it required robust server-side validation to lock time slots and prevent double bookings while integrating with payment states."
  },
  {
    id: 3,
    title: "Landing Page Template",
    description: "A simple, responsive landing page template created as a demo.",
    longDescription: "A versatile, high-performance landing page template designed for SaaS products and digital services. Focuses on conversion rate optimization through strategic layout, compelling copy sections, and clear calls to action.\n\nBuilt with modern web standards to ensure perfect scores on Lighthouse for performance, accessibility, and SEO.",
    image: "/projects/project3.png",
    images: ["/projects/project3.png"],
    tags: ["React", "Typescript", "TailwindCSS", "Framer Motion"],
    demoUrl: "https://admin-dashboard-eight-theta-55.vercel.app/",
    githubUrl: "https://github.com/DN-75/admin-dashboard",
    features: [
      "Highly optimized for performance and SEO",
      "Fully responsive and mobile-first approach",
      "Customizable theme and typography",
      "Smooth scroll animations and interactions"
    ]
  },
  {
    id: 1,
    title: "InternConnect",
    description: "A responsive frontend landing page designed to showcase internship opportunities and connect students with companies.",
    longDescription: "InternConnect is a modern, responsive landing page built to connect students looking for internship opportunities with prospective employers. It features an interactive UI layout demonstrating internship listings, search filter ideas, and clean layout patterns.\n\nBuilt entirely as a static frontend application without a backend database, it focuses on delivering a smooth and intuitive user interface using React, Tailwind CSS, and TypeScript.",
    image: "/projects/project1.png",
    images: ["/projects/project1.png"], // Placeholder, replace with actual screenshots
    tags: ["React", "TailwindCSS", "TypeScript"],
    demoUrl: "https://interconnect-three.vercel.app/",
    githubUrl: "https://github.com/DN-75/Term-1-Project",
    features: [
      "Modern and fully responsive design",
      "Interactive mock search and filtering component",
      "Clean visual hierarchy for internship listings",
      "Call-to-action sections for both student candidates and companies"
    ]
  },
];

export default function ProjectsSection() {
  // The card list can be over 10x taller than a phone screen, so any visible pixel must reveal it.
  const revealRef = useScrollReveal({ threshold: 0 });
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <section id="projects" className="py-24 px-4 border-t-2 border-foreground bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
      <div className="container mx-auto max-w-6xl">
        <div className="mb-20 text-center reveal-init delay-100">
          <h2 
            className="text-5xl md:text-6xl font-black tracking-tight uppercase text-foreground"
            // style={{ textShadow: '2px 2px 0px hsl(var(--background)), 4px 4px 0px hsl(var(--foreground))' }}
          >
            Featured Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-16 reveal-init delay-200">
          {projects.map((project, idx) => {
            const isImageLeft = idx % 2 === 0;
            const rotationClass = idx % 2 === 0 ? "rotate-[-1.2deg]" : "rotate-[1.2deg]";
            
            return (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${project.title}`}
                className={`relative w-full border-[3px] border-foreground bg-background neo-shadow group cursor-pointer transition-all duration-300 hover:rotate-0 hover:translate-x-[6px] hover:translate-y-[6px] hover:shadow-none focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-4 ${rotationClass}`}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {/* Project Cover Image */}
                  <div
                    className={`w-full h-64 lg:h-auto min-h-[260px] lg:min-h-[380px] bg-foreground relative overflow-hidden order-1 ${
                      isImageLeft ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full h-full object-cover ${
                        project.imagePosition === "left" ? "object-left" : "object-top"
                      } grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500`}
                    />
                  </div>

                  {/* Project Text Content */}
                  <div
                    className={`p-6 md:p-10 flex flex-col justify-between border-t-[3px] lg:border-t-0 border-foreground bg-background order-2 ${
                      isImageLeft ? "lg:order-2 lg:border-l-[3px]" : "lg:order-1 lg:border-r-[3px]"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-4 flex-wrap">
                        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-foreground">
                          {project.title}
                        </h3>
                        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} source code on GitHub`}
                              className="w-8 h-8 border-2 border-foreground bg-white flex items-center justify-center neo-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-200"
                            >
                              <Github size={16} className="text-foreground" />
                            </a>
                          )}
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.title} live demo`}
                              className="w-8 h-8 border-2 border-foreground bg-white flex items-center justify-center neo-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-200"
                            >
                              <ExternalLink size={16} className="text-foreground" />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-foreground/85 font-medium text-sm md:text-base leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.tags.slice(0, 6).map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className="px-3 py-1 bg-foreground text-background font-bold text-[10px] md:text-xs tracking-wider uppercase border border-foreground"
                        >
                          {tag.toUpperCase()}
                        </span>
                      ))}
                      {project.tags.length > 6 && (
                        <span className="px-3 py-1 bg-secondary text-foreground font-bold text-[10px] md:text-xs tracking-wider uppercase border border-foreground">
                          +{project.tags.length - 6} MORE
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ProjectDetailModal
        key={selectedProject?.id ?? "closed"}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}