import { useScrollReveal } from "../hooks/useScrollReveal";

export default function HeroSection() {
    const revealRef = useScrollReveal();

    return (
        <section
            id="hero"
            className="relative min-h-[100dvh] flex flex-col justify-center pt-24 pb-12 px-4 md:px-8 lg:px-16 bg-background"
        >
            <div className="container mx-auto max-w-6xl">
                <div 
                    ref={revealRef as React.RefObject<HTMLDivElement>} 
                    className="flex flex-col space-y-10 md:space-y-14"
                >
                    {/* Typography */}
                    <div className="reveal-init delay-100 flex justify-center lg:justify-start lg:pl-12">
                        <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-none text-foreground uppercase">
                            HI, I'M DINETH
                        </h1>
                    </div>

                    <div className="flex flex-col md:ml-24 lg:ml-48 space-y-8 max-w-2xl mx-auto lg:mx-0">
                        {/* Role with Vertical Line */}
                        <div className="border-l-[3px] border-foreground pl-6 reveal-init delay-200 py-1">
                            <p className="text-sm md:text-base font-bold tracking-widest text-foreground uppercase leading-relaxed">
                                CSE STUDENT <span className="mx-2 font-black">·</span> WEB DEVELOPER <span className="mx-2 font-black">·</span> CYBERSECURITY<br className="hidden md:block" /> ENTHUSIAST
                            </p>
                        </div>

                        {/* Description */}
                        <div className="pl-6 reveal-init delay-300">
                            <p className="text-base md:text-lg font-medium text-foreground/80 leading-relaxed">
                                Passionate about building secure, scalable web applications and exploring the intricacies of network security. Currently pursuing a degree in Computer Science Engineering with a strong focus on bridging the gap between elegant code and robust defense mechanisms.
                            </p>
                        </div>

                        {/* Buttons */}
                        <div className="pl-6 pt-2 flex flex-wrap gap-4 reveal-init delay-400">
                            <a href="#projects" className="bg-foreground text-background font-bold uppercase text-xs md:text-sm tracking-widest py-4 px-8 border-2 border-foreground hover:bg-background hover:text-foreground transition-colors">
                                VIEW MY PROJECTS
                            </a>
                            <a href="/CV.pdf" download className="bg-transparent text-foreground font-bold uppercase text-xs md:text-sm tracking-widest py-4 px-8 border-2 border-foreground hover:bg-foreground hover:text-background transition-colors">
                                DOWNLOAD RESUME
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
