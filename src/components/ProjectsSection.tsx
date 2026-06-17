import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ProjectDetailModal from "./ProjectDetailModal";
import type { ProjectData } from "./ProjectDetailModal";

const projects: ProjectData[] = [
  {
    id: 1,
    title: "InternConnect",
    description: "A website to find and share internship opportunities.",
    longDescription: "InternConnect is a comprehensive platform designed to bridge the gap between students seeking internships and companies offering them. It features a robust search and filtering system, allowing users to find opportunities that match their specific skills and interests.\n\nThe platform includes user profiles for both students and employers, application tracking, and an integrated messaging system to facilitate communication.",
    image: "/projects/project1.png",
    images: ["/projects/project1.png"], // Placeholder, replace with actual screenshots
    tags: ["React", "TailwindCSS", "TypeScript", "Node.js", "Express", "MongoDB"],
    demoUrl: "https://interconnect-three.vercel.app/",
    githubUrl: "https://github.com/DN-75/Term-1-Project",
    features: [
      "Advanced search and filtering for internships",
      "User authentication and role-based access control",
      "Interactive dashboard for tracking applications",
      "Responsive design for mobile and desktop"
    ],
    challenges: "One of the main challenges was designing an intuitive and efficient database schema to handle complex relationships between users, companies, and applications. We solved this by using MongoDB's flexible document model and optimizing queries with proper indexing."
  },
  {
    id: 2,
    title: "Trinity Showdown Dashboard",
    description: "A registration dashboard website for the Trinity Showdown e-sports event.",
    longDescription: "This dashboard was custom-built for the Trinity Showdown e-sports tournament to streamline the registration and team management process. It provides a centralized hub for participants to sign up, manage their rosters, and view tournament brackets.\n\nThe admin interface allows organizers to easily review applications, manage the event schedule, and communicate with participants.",
    image: "/projects/project2.png",
    images: ["/projects/project2.png"],
    tags: ["TypeScript", "React", "TailwindCSS", "Supabase"],
    demoUrl: "https://trinity-showdown.vercel.app/",
    githubUrl: "https://github.com/DN-75/Bolt-site-2",
    features: [
      "Secure team registration and roster management",
      "Real-time updates for tournament brackets",
      "Admin dashboard for event organizers",
      "Integration with Discord for notifications"
    ]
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
];

export default function ProjectsSection() {
  const revealRef = useScrollReveal();
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <section id="projects" className="py-24 px-4 border-t border-border bg-secondary/30" ref={revealRef as React.RefObject<HTMLElement>}>
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center reveal-init delay-100">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-foreground mx-auto mt-4"></div>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            A selection of my recent work. Click on any project to view detailed information, 
            technologies used, and key features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-init delay-200">
          {projects.map((project, index) => {
            // Generating a dummy date or use index to show variety
            const dates = ["June 2, 2026", "May 28, 2026", "March 11, 2026"];
            const date = dates[index % dates.length];
            const primaryCategory = project.tags.length > 0 ? project.tags[0] : "Project";

            return (
              <div
                key={project.id}
                className="group bg-card rounded-[24px] overflow-hidden flex flex-col card-hover cursor-pointer transition-all duration-300 hover:-translate-y-1"
                onClick={() => setSelectedProject(project)}
              >
                {/* Image Section */}
                <div className="h-40 overflow-hidden relative border-b border-border/30 bg-secondary/50 shrink-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      View Details
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex-grow">
                    <h3 className="text-xl font-medium mb-2 text-foreground tracking-tight">
                      {project.title}
                    </h3>
                    <p className="font-serif text-muted-foreground text-base leading-relaxed mb-5 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <div className="pt-4 pb-1 border-t border-border/80 mb-5 flex flex-col gap-2">
                      <span className="text-[11px] font-semibold tracking-widest text-foreground/70 uppercase">Technologies</span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 4).map((tag, idx) => (
                          <span key={idx} className="px-2 py-1 text-[11px] font-medium bg-foreground/[0.03] border border-border/80 rounded-md text-foreground/80">
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="px-2 py-1 text-[11px] font-medium bg-foreground/[0.03] border border-border/80 rounded-md text-foreground/80">
                            +{project.tags.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    <button className="bg-[#191919] hover:bg-black text-white text-sm font-medium px-5 py-2.5 rounded-lg inline-flex items-center transition-colors w-full justify-center">
                      View project <span className="ml-2">→</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ProjectDetailModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
};