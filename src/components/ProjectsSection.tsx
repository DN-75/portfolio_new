import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ProjectDetailModal from "./ProjectDetailModal";
import type { ProjectData } from "./ProjectDetailModal";
import { Github, ExternalLink } from "lucide-react";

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
                className={`relative w-full border-[3px] border-foreground bg-background neo-shadow group cursor-pointer transition-all duration-300 hover:rotate-0 hover:translate-x-[6px] hover:translate-y-[6px] hover:shadow-none ${rotationClass}`}
                onClick={() => setSelectedProject(project)}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  {isImageLeft ? (
                    <>
                      {/* Image Left */}
                      <div className="w-full h-64 lg:h-auto min-h-[260px] lg:min-h-[380px] bg-foreground relative overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500"
                        />
                      </div>
                      {/* Text Right */}
                      <div className="p-6 md:p-10 flex flex-col justify-between border-t-[3px] lg:border-t-0 lg:border-l-[3px] border-foreground bg-background">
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
                          {project.tags.map((tag, tagIdx) => (
                            <span key={tagIdx} className="px-3 py-1 bg-foreground text-background font-bold text-[10px] md:text-xs tracking-wider uppercase border border-foreground">
                              {tag.toUpperCase()}
                            </span>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Text Left */}
                      <div className="p-6 md:p-10 flex flex-col justify-between order-2 lg:order-1 border-t-[3px] lg:border-t-0 lg:border-r-[3px] border-foreground bg-background">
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
                          {project.tags.map((tag, tagIdx) => (
                            <span key={tagIdx} className="px-3 py-1 bg-foreground text-background font-bold text-[10px] md:text-xs tracking-wider uppercase border border-foreground">
                              {tag.toUpperCase()}
                            </span>
                          ))}
                        </div>
                      </div>
                      {/* Image Right */}
                      <div className="w-full h-64 lg:h-auto min-h-[260px] lg:min-h-[380px] bg-foreground order-1 lg:order-2 relative overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500"
                        />
                      </div>
                    </>
                  )}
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
}