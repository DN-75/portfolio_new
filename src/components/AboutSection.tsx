import { useScrollReveal } from "../hooks/useScrollReveal";

export default function AboutSection() {
    const revealRef = useScrollReveal();

    return (
        <section id="about" className="py-24 px-4 border-t-2 border-foreground bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    
                    {/* Left Column: Image */}
                    <div className="order-2 lg:order-1 reveal-init delay-200 flex justify-center lg:justify-start">
                        <div className="relative w-full max-w-sm aspect-[4/5] bg-background border-[3px] border-foreground rotate-[-3deg] hover:rotate-0 transition-all duration-300 ease-in-out">
                            <img 
                                src="/dineth .jpg" 
                                alt="Dineth Nimsara" 
                                className="w-full h-full object-cover grayscale contrast-110 hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </div>

                    {/* Right Column: Text & Stats */}
                    <div className="order-1 lg:order-2 space-y-8 reveal-init delay-100">
                        <div>
                            <h2 
                                className="text-5xl md:text-6xl font-black tracking-tight uppercase text-foreground"
                                // style={{ textShadow: '2px 2px 0px hsl(var(--background)), 4px 4px 0px hsl(var(--foreground))' }}
                            >
                                ABOUT ME
                            </h2>
                        </div>

                        <div className="border-l-[3px] border-foreground pl-6 py-1">
                            <p className="text-foreground font-medium text-lg leading-relaxed">
                                I am a dedicated Computer Science student with a dual passion for full-stack web development and offensive cybersecurity. My approach combines the structural elegance of modern web frameworks with the rigorous testing methodologies of a security analyst. I thrive in environments that challenge me to solve complex problems while maintaining a clean, user-centric perspective.
                            </p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-3 gap-4 pt-4">
                            {/* Stat 1 */}
                            <div className="bg-background border-[3px] border-foreground p-4 md:p-6 flex flex-col items-center justify-center text-center neo-shadow-sm hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all duration-200 cursor-default">
                                <span className="text-3xl md:text-4xl font-black text-foreground">3+</span>
                                <span className="text-[10px] md:text-xs font-bold tracking-widest text-foreground uppercase mt-1">Projects</span>
                            </div>
                            
                            {/* Stat 2 */}
                            <div className="bg-background border-[3px] border-foreground p-4 md:p-6 flex flex-col items-center justify-center text-center neo-shadow-sm hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all duration-200 cursor-default">
                                <span className="text-3xl md:text-4xl font-black text-foreground">20+</span>
                                <span className="text-[10px] md:text-xs font-bold tracking-widest text-foreground uppercase mt-1">Blog Posts</span>
                            </div>
                            
                            {/* Stat 3 */}
                            <div className="bg-background border-[3px] border-foreground p-4 md:p-6 flex flex-col items-center justify-center text-center neo-shadow-sm hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all duration-200 cursor-default">
                                <span className="text-3xl md:text-4xl font-black text-foreground">1</span>
                                <span className="text-[10px] md:text-xs font-bold tracking-widest text-foreground uppercase mt-1">Internships</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}