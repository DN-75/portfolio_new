import { useScrollReveal } from "../hooks/useScrollReveal";

export default function AboutSection() {
    const revealRef = useScrollReveal();

    return (
        <section id="about" className="py-24 px-4 border-t border-border bg-secondary/30" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Text */}
                    <div className="space-y-8 reveal-init delay-100">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
                                About Me
                            </h2>
                            <div className="w-16 h-1 bg-foreground mt-4"></div>
                        </div>

                        <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                            <p>
                                I specialize in building fast, intuitive, and scalable web interfaces using
                                modern front-end technologies. My work focuses on creating smooth user
                                experiences that are both visually appealing and technically optimized.
                            </p>
                            <p>
                                Alongside development, I bring a strong background in penetration testing,
                                allowing me to identify vulnerabilities and ensure the applications I build are
                                secure and resilient. I’m always learning and refining my craft across both
                                development and cyber security.
                            </p>
                        </div>
                    </div>

                    {/* Right Column: Stats */}
                    <div className="grid grid-cols-2 gap-4 sm:gap-6 reveal-init delay-200">
                        {/* Stat 1 */}
                        <div className="bg-card border border-border p-8 rounded-lg text-center flex flex-col items-center justify-center space-y-2 card-hover">
                            <span className="text-4xl md:text-5xl font-bold text-foreground">10+</span>
                            <span className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Projects</span>
                        </div>
                        
                        {/* Stat 2 */}
                        <div className="bg-card border border-border p-8 rounded-lg text-center flex flex-col items-center justify-center space-y-2 card-hover">
                            <span className="text-4xl md:text-5xl font-bold text-foreground">3</span>
                            <span className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Domains</span>
                        </div>
                        
                        {/* Stat 3 */}
                        <div className="bg-card border border-border p-8 rounded-lg text-center flex flex-col items-center justify-center space-y-2 col-span-2 card-hover">
                            <span className="text-4xl md:text-5xl font-bold text-foreground">2</span>
                            <span className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Years Experience</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};