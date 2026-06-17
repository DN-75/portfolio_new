export const Footer = () => {
  return (
    <footer className="py-10 px-4 bg-background border-t border-foreground/30">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left: Copyright */}
        <p className="text-sm text-foreground font-bold">
          &copy; {new Date().getFullYear()} CSE Portfolio. All rights reserved.
        </p>
        
        {/* Center: Social Links */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm font-bold text-foreground">
          <a href="https://github.com/DN-75" target="_blank" rel="noreferrer" className="hover:underline transition-all">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/dineth-nimsara/" target="_blank" rel="noreferrer" className="hover:underline transition-all">
            LinkedIn
          </a>
          <a href="https://twitter.com/" target="_blank" rel="noreferrer" className="hover:underline transition-all">
            Twitter
          </a>
          <a href="mailto:dineth75nimsara75@gmail.com" className="hover:underline transition-all">
            Email
          </a>
        </div>
        
        {/* Right: CSE Portfolio Brand */}
        <span className="text-sm font-black uppercase tracking-tight text-foreground select-none">
          CSE PORTFOLIO
        </span>
      </div>
    </footer>
  );
};
