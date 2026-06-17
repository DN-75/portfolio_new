import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ProjectDetailModal from "./ProjectDetailModal";
import type { ProjectData } from "./ProjectDetailModal";
import { Github, ExternalLink } from "lucide-react";

const projects: ProjectData[] = [
  {
    id: 1,
    title: "SecureVault",
    description: "A highly secure file storage web application focusing on end-to-end encryption and zero-knowledge architecture.",
    longDescription: "SecureVault is a next-generation file security platform. It provides end-to-end client-side encryption, meaning files are encrypted in the browser before being uploaded, ensuring complete privacy.\n\nBuilt on a zero-knowledge architecture, even server administrators cannot access user data. Key features include secure file sharing via time-limited link generation, real-time download alerts, and multi-factor authentication.",
    image: "/projects/securevault.png",
    images: ["/projects/securevault.png"],
    tags: ["Web App", "Security"],
    demoUrl: "https://interconnect-three.vercel.app/",
    githubUrl: "https://github.com/DN-75/Term-1-Project",
    features: [
      "Client-side AES-GCM 256-bit encryption",
      "Zero-knowledge key exchange protocol",
      "Time-restricted and password-protected sharing links",
      "Comprehensive activity logging and security audits"
    ],
    challenges: "Developing high-performance encryption in Javascript without blocking the main UI thread was challenging. We solved this by offloading cryptography tasks to Web Workers."
  },
  {
    id: 2,
    title: "NetScan Pro",
    description: "A lightweight, fast network vulnerability scanner built in Python, designed for rapid reconnaissance during initial pentesting phases.",
    longDescription: "NetScan Pro is a utility for network security analysts and administrators. It scans local subnets, discovers active hosts, maps open ports, and attempts to perform service banner grabbing to identify potential vulnerabilities.\n\nIt features an interactive terminal interface alongside HTML report generation for post-scan documentation.",
    image: "/projects/netscan.png",
    images: ["/projects/netscan.png"],
    tags: ["Security Tool", "Python"],
    demoUrl: "https://trinity-showdown.vercel.app/",
    githubUrl: "https://github.com/DN-75/Bolt-site-2",
    features: [
      "High-speed asynchronous port scanning",
      "Passive OS fingerprinting and service detection",
      "Automated CVE lookup against scanned services",
      "HTML and JSON report exporting"
    ]
  },
  {
    id: 3,
    title: "Trinity Showdown",
    description: "A custom tournament registration dashboard and bracket management application built for competitive e-sports events.",
    longDescription: "A custom tournament hub designed to handle large-scale competitive gaming registrations. Includes user authentication, team roster editing, and live tournament brackets updating.\n\nOrganizers have access to a rich admin dashboard to coordinate matches, input scores, and broadcast announcements to players.",
    image: "/projects/project2.png",
    images: ["/projects/project2.png"],
    tags: ["React", "Typescript", "Supabase"],
    demoUrl: "https://admin-dashboard-eight-theta-55.vercel.app/",
    githubUrl: "https://github.com/DN-75/admin-dashboard",
    features: [
      "Real-time bracket generation and score updates",
      "Discord webhook integrations for automated match alerts",
      "Secure payment processing for entry fees",
      "Responsive admin dashboard with analytical graphs"
    ]
  }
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
            style={{ textShadow: '2px 2px 0px hsl(var(--background)), 4px 4px 0px hsl(var(--foreground))' }}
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