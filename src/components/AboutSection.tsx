import { useScrollReveal } from "../hooks/useScrollReveal";

export default function AboutSection() {
    const revealRef = useScrollReveal();

    return (
        <section id="about" className="py-24 px-4 border-t-2 border-foreground bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    
                    {/* Left Column: Image */}
                    <div className="order-2 lg:order-1 reveal-init delay-200 flex justify-center lg:justify-start">
                        <div className="relative w-full max-w-md aspect-[4/5] bg-foreground neo-shadow border-2 border-foreground">
                            <img 
                                src="/dineth .jpg" 
                                alt="Dineth Nimsara" 
                                className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                    </div>

                    {/* Right Column: Text & Stats */}
                    <div className="order-1 lg:order-2 space-y-12 reveal-init delay-100">
                        <div>
                            <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase text-foreground">
                                ABOUT ME
                            </h2>
                        </div>

                        <div className="space-y-6 text-foreground font-medium text-lg leading-relaxed">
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

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-6 pt-6">
                            {/* Stat 1 */}
                            <div className="bg-white border-2 border-foreground p-6 flex flex-col justify-center space-y-2 neo-shadow-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-default">
                                <span className="text-4xl md:text-5xl font-black text-foreground">10+</span>
                                <span className="text-xs md:text-sm font-bold tracking-widest text-foreground uppercase">Projects</span>
                            </div>
                            
                            {/* Stat 2 */}
                            <div className="bg-white border-2 border-foreground p-6 flex flex-col justify-center space-y-2 neo-shadow-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-default">
                                <span className="text-4xl md:text-5xl font-black text-foreground">3</span>
                                <span className="text-xs md:text-sm font-bold tracking-widest text-foreground uppercase">Domains</span>
                            </div>
                            
                            {/* Stat 3 */}
                            <div className="bg-white border-2 border-foreground p-6 col-span-2 flex flex-row items-center justify-between neo-shadow-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-default">
                                <span className="text-xs md:text-sm font-bold tracking-widest text-foreground uppercase">Experience</span>
                                <span className="text-4xl md:text-5xl font-black text-foreground">2 YEARS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};