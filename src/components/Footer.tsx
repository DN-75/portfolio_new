import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="py-10 px-4 bg-background border-t border-foreground/30">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left: Copyright */}
        <p className="text-sm text-foreground font-bold">
          &copy; {new Date().getFullYear()} DN Portfolio. All rights reserved.
        </p>
        
        {/* Center: Social Links */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm font-bold text-foreground">
          <a href="https://github.com/DN-75" target="_blank" rel="noreferrer" className="hover:underline transition-all flex items-center gap-2">
            <FaGithub size={18} /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/dineth-nimsara/" target="_blank" rel="noreferrer" className="hover:underline transition-all flex items-center gap-2">
            <FaLinkedin size={18} /> LinkedIn
          </a>
          <a href="https://wa.me/94741214833" target="_blank" rel="noreferrer" className="hover:underline transition-all flex items-center gap-2">
            <FaWhatsapp size={18} /> WhatsApp
          </a>
          <a href="mailto:dineth75nimsara75@gmail.com" className="hover:underline transition-all flex items-center gap-2">
            <FaEnvelope size={18} /> Email
          </a>
        </div>
        
        {/* Right: CSE Portfolio Brand */}
        <span className="text-sm font-black uppercase tracking-tight text-foreground select-none">
          DN PORTFOLIO
        </span>
      </div>
    </footer>
  );
};
