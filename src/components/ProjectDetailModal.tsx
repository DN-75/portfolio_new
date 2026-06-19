import { X, ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";

export interface ProjectData {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  videoUrl?: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  features: string[];
  challenges?: string;
}

interface ProjectDetailModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useBodyScrollLock(!!project);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!project) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="bg-background/90 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-background backdrop-blur-md border-b border-border p-4 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-foreground">{project.title}</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-secondary/80 cursor-pointer text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-12">
          {/* Media Section */}
          <div className="space-y-4">
            {project.videoUrl ? (
              <div className="aspect-video w-full rounded-md overflow-hidden bg-background border border-border">
                <iframe 
                  src={project.videoUrl} 
                  title={`${project.title} Demo`}
                  className="w-full h-full"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              project.images.length > 0 && (
                <div className="relative aspect-video w-full rounded-md overflow-hidden bg-background border border-border group">
                  <img 
                    src={project.images[currentImageIndex]} 
                    alt={`${project.title} screenshot ${currentImageIndex + 1}`} 
                    className="w-full h-full object-cover"
                  />
                  
                  {project.images.length > 1 && (
                    <>
                      <button 
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button 
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                      >
                        <ChevronRight size={20} />
                      </button>
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                        {project.images.map((_, idx) => (
                          <div 
                            key={idx} 
                            className={`w-2 h-2 rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )
            )}
            
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground border border-border">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Description & Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-3 border-b border-border pb-2">Overview</h3>
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {project.longDescription}
                </p>
              </div>

              {project.features && project.features.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold mb-3 border-b border-border pb-2">Key Features</h3>
                  <ul className="list-disc list-outside text-muted-foreground space-y-2">
                    {project.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.challenges && (
                <div>
                  <h3 className="text-xl font-bold mb-3 border-b border-border pb-2">Challenges & Learnings</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.challenges}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-secondary/30 p-6 rounded-md border border-border">
                <h3 className="text-lg font-bold mb-4">Links</h3>
                <div className="space-y-3">
                  {project.demoUrl && (
                    <a 
                      href={project.demoUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center justify-between w-full p-3 rounded bg-primary text-primary-foreground hover:bg-[#333333] transition-colors"
                    >
                      <span className="font-medium">Live Demo</span>
                      <ExternalLink size={18} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center justify-between w-full p-3 rounded border border-border bg-card text-foreground hover:bg-secondary/50 transition-colors"
                    >
                      <span className="font-medium">Source Code</span>
                      <Github size={18} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
