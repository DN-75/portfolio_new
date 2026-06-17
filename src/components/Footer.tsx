import { ArrowUp, Github, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-background border-t-2 border-foreground">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-foreground font-bold uppercase tracking-widest">
          &copy; {new Date().getFullYear()} DINETH NIMSARA. ALL RIGHTS RESERVED.
        </p>
        
        <div className="flex items-center gap-6">
          <div className="flex gap-4">
            <a href="https://github.com/DN-75" target="_blank" rel="noreferrer" className="text-background bg-foreground p-3 neo-border neo-shadow-sm hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/dineth-nimsara/" target="_blank" rel="noreferrer" className="text-background bg-foreground p-3 neo-border neo-shadow-sm hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all">
              <Linkedin size={24} />
            </a>
          </div>
          
          <div className="w-0.5 h-8 bg-foreground hidden md:block"></div>
          
          <a
            href="#hero"
            className="p-3 border-2 border-foreground bg-white text-foreground flex items-center gap-2 text-sm font-bold uppercase tracking-widest neo-shadow-sm hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all"
          >
            <span>TOP</span>
            <ArrowUp size={20} strokeWidth={3} />
          </a>
        </div>
      </div>
    </footer>
  );
};
