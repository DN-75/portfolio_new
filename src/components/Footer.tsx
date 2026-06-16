
import { ArrowUp, Github, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-background border-t border-border">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-muted-foreground font-medium">
          &copy; {new Date().getFullYear()} Dineth Nimsara. All rights reserved.
        </p>
        
        <div className="flex items-center gap-6">
          <div className="flex gap-4">
            <a href="https://github.com/DN-75" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/dineth-nimsara/" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2">
              <Linkedin size={20} />
            </a>
          </div>
          
          <div className="w-px h-6 bg-border hidden md:block"></div>
          
          <a
            href="#hero"
            className="p-2 border border-border rounded hover:bg-secondary transition-colors text-foreground flex items-center gap-2 text-sm font-bold uppercase tracking-widest"
          >
            <span>Top</span>
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};
