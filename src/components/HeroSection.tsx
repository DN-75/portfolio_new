import { useScrollReveal } from "../hooks/useScrollReveal";

export default function HeroSection() {
    const revealRef = useScrollReveal();

    return (
        <section
            id="hero"
            className="relative min-h-[100dvh] flex items-center pt-24 pb-12 px-4"
        >
            <div className="container mx-auto">
                <div 
                    ref={revealRef as React.RefObject<HTMLDivElement>} 
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center"
                >
                    {/* Text Column */}
                    <div className="order-2 lg:order-1 space-y-8 max-w-2xl">
                        <div className="space-y-4">
                            <p className="text-sm font-bold tracking-widest text-muted-foreground uppercase reveal-init delay-100">
                                Hi, I'm
                            </p>
                            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] text-foreground reveal-init delay-200">
                                DINETH<br />NIMSARA
                            </h1>
                        </div>

                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed reveal-init delay-300">
                            I build modern, intuitive web interfaces and reinforce them with strong security testing. I’m an undergraduate at the University of Moratuwa, Department of Computer Science and Engineering.
                        </p>

                        <div className="pt-4 flex flex-wrap gap-4 reveal-init delay-400">
                            <a href="#projects" className="cosmic-button">
                                View My Work
                            </a>
                            <a href="/CV.pdf" download className="cosmic-button-outline">
                                Download CV
                            </a>
                        </div>
                    </div>

                    {/* Image Column */}
                    <div className="order-1 lg:order-2 flex justify-center lg:justify-end reveal-init delay-300">
                        <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[480px] rounded-lg overflow-hidden border border-border shadow-2xl">
                            <img 
                                src="/dineth .jpg" 
                                alt="Dineth Nimsara" 
                                className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                            />
                            {/* Decorative framing */}
                            <div className="absolute inset-0 ring-1 ring-inset ring-black/10 z-10 pointer-events-none"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
