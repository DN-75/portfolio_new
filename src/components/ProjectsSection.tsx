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
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden border border-border flex flex-col card-hover cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="h-56 overflow-hidden relative border-b border-border bg-secondary/50">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    View Details
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="px-2 py-1 text-xs font-medium border border-border rounded-md bg-secondary/50 text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-2 py-1 text-xs font-medium border border-border rounded-md bg-secondary/50 text-muted-foreground">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectDetailModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
};