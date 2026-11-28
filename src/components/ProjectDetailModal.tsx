import { X, ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useBodyScrollLock } from "../hooks/useBodyScrollLock";

export interface ProjectData {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  imagePosition?: "left" | "top";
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

function renderFormattedText(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={index}
          className="font-mono text-[0.86em] px-1.5 py-0.5 bg-secondary text-foreground border border-foreground/25"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useBodyScrollLock(!!project);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const imageCount = project?.images.length ?? 0;

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && imageCount > 1 && !project.videoUrl) {
        setCurrentImageIndex((prev) => (prev - 1 + imageCount) % imageCount);
      } else if (event.key === "ArrowRight" && imageCount > 1 && !project.videoUrl) {
        setCurrentImageIndex((prev) => (prev + 1) % imageCount);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, imageCount, onClose]);

  if (!project) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  const hasLinks = Boolean(project.demoUrl || project.githubUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="bg-background w-full max-w-4xl max-h-[90vh] overflow-y-auto border-[3px] border-foreground neo-shadow relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-background border-b-[3px] border-foreground px-5 py-4 md:px-6 flex justify-between items-center gap-4 z-10">
          <h2
            id="project-modal-title"
            className="text-xl md:text-2xl font-black uppercase tracking-tight text-foreground"
          >
            {project.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 shrink-0 border-2 border-foreground bg-card flex items-center justify-center neo-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-200 cursor-pointer text-foreground focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-2"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-5 md:p-8 space-y-8">
          {/* Media Section */}
          <div className="space-y-4">
            {project.videoUrl ? (
              <div className="aspect-video w-full overflow-hidden bg-card border-[3px] border-foreground">
                <iframe
                  src={project.videoUrl}
                  title={`${project.title} Demo`}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            ) : (
              project.images.length > 0 && (
                <div className="space-y-3">
                  <div className="relative aspect-video w-full overflow-hidden bg-white border-[3px] border-foreground">
                    <img
                      src={project.images[currentImageIndex]}
                      alt={`${project.title} screenshot ${currentImageIndex + 1} of ${project.images.length}`}
                      className="w-full h-full object-contain"
                    />

                    {project.images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={prevImage}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 border-2 border-foreground bg-card/95 text-foreground flex items-center justify-center neo-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-2"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={nextImage}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 border-2 border-foreground bg-card/95 text-foreground flex items-center justify-center neo-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-2"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}
                  </div>

                  {project.images.length > 1 && (
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2" role="tablist" aria-label="Screenshot selection">
                        {project.images.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            role="tab"
                            aria-selected={idx === currentImageIndex}
                            aria-label={`View screenshot ${idx + 1}`}
                            onClick={() => setCurrentImageIndex(idx)}
                            className={`h-2.5 transition-all cursor-pointer border border-foreground ${
                              idx === currentImageIndex
                                ? "w-7 bg-foreground"
                                : "w-2.5 bg-card hover:bg-secondary"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-xs font-bold tabular-nums text-foreground/80">
                        {currentImageIndex + 1} / {project.images.length}
                      </span>
                    </div>
                  )}
                </div>
              )
            )}

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-foreground text-background font-bold text-xs tracking-wider uppercase border border-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Overview, Features, Challenges & Links */}
          <div className={`grid grid-cols-1 ${hasLinks ? "md:grid-cols-3" : ""} gap-8 items-start`}>
            <div className={hasLinks ? "md:col-span-2 md:order-1" : ""}>
              <h3 className="text-lg font-black uppercase tracking-tight mb-3 border-b-2 border-foreground pb-2 text-foreground">
                Overview
              </h3>
              <p className="text-foreground/85 text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                {renderFormattedText(project.longDescription)}
              </p>
            </div>

            {project.features && project.features.length > 0 && (
              <div className={hasLinks ? "md:col-span-3 md:order-3" : ""}>
                <h3 className="text-lg font-black uppercase tracking-tight mb-3 border-b-2 border-foreground pb-2 text-foreground">
                  Key Features
                </h3>
                <ul className="list-disc pl-5 text-foreground/85 text-sm md:text-base space-y-2.5 leading-relaxed">
                  {project.features.map((feature, idx) => (
                    <li key={idx}>{renderFormattedText(feature)}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.challenges && (
              <div className={hasLinks ? "md:col-span-3 md:order-4" : ""}>
                <h3 className="text-lg font-black uppercase tracking-tight mb-3 border-b-2 border-foreground pb-2 text-foreground">
                  Challenges & Learnings
                </h3>
                <p className="text-foreground/85 text-sm md:text-base leading-relaxed">
                  {renderFormattedText(project.challenges)}
                </p>
              </div>
            )}

            {hasLinks && (
              <div className="bg-card p-5 border-2 border-foreground neo-shadow-sm md:order-2">
                <h3 className="text-base font-black uppercase tracking-tight mb-4 text-foreground">
                  Links
                </h3>
                <div className="space-y-3">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full px-4 py-3 border-2 border-foreground bg-foreground text-background font-bold text-sm uppercase tracking-wide neo-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-200"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={16} />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full px-4 py-3 border-2 border-foreground bg-background text-foreground font-bold text-sm uppercase tracking-wide neo-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-200"
                    >
                      <span>Source Code</span>
                      <Github size={16} />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
