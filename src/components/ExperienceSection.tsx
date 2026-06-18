import { useScrollReveal } from "../hooks/useScrollReveal";

const experiences = [
    {
        id: 1,
        role: "WEB DEVELOPER & PENETRATION TESTER",
        company: "FREELANCE",
        period: "2022 - PRESENT",
        description: "Specializing in building fast, intuitive, and scalable web interfaces using modern front-end technologies while bringing a strong background in penetration testing to identify vulnerabilities and ensure application security.",
    }
];

export default function ExperienceSection() {
    const revealRef = useScrollReveal();

    return (
        <section id="experience" className="py-24 px-4 border-t-2 border-foreground bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
                    
                    {/* Left Column: Title (sticky on desktop, normal flow on mobile) */}
                    <div className="col-span-1 lg:col-span-5 text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tighter uppercase text-foreground text-left lg:text-right pr-0 lg:pr-8 lg:sticky lg:top-24 mb-12 lg:mb-0 z-10 select-none break-words">
                        EXPERIENCE
                    </div>

                    {/* Right Column: Timeline Content */}
                    <div className="col-span-1 lg:col-span-7 relative pl-8 lg:pl-16 py-2 space-y-16">
                        {/* Vertical Timeline Line */}
                        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-foreground"></div>

                        {/* Timeline Items */}
                        <div className="space-y-16 reveal-init delay-200">
                            {experiences.map((exp, idx) => {
                                const isFirst = idx === 0;
                                return (
                                    <div key={exp.id} className="relative">
                                        {/* Timeline Node */}
                                        {isFirst ? (
                                            <div className="absolute left-[-36px] lg:left-[-68px] w-2 h-4 border-2 border-foreground bg-background z-20 top-[8px]"></div>
                                        ) : (
                                            <div className="absolute left-[-38px] lg:left-[-70px] w-3 h-3 bg-foreground z-20 top-[10px]"></div>
                                        )}

                                        {/* Content */}
                                        <div className="space-y-4">
                                            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-foreground leading-tight">
                                                {exp.role}
                                            </h3>
                                            
                                            <div>
                                                <span className="inline-block border-2 border-foreground bg-white text-foreground font-bold text-xs md:text-sm px-3 py-1 uppercase rounded-sm neo-shadow-sm">
                                                    {exp.company} • {exp.period}
                                                </span>
                                            </div>
                                            
                                            <ul className="space-y-3 pt-2">
                                                <li className="flex items-start gap-3 text-foreground/90 font-medium text-base md:text-lg">
                                                    <span className="shrink-0 text-foreground">→</span>
                                                    <span>Specializing in building fast, intuitive, and scalable web interfaces using modern front-end technologies.</span>
                                                </li>
                                                <li className="flex items-start gap-3 text-foreground/90 font-medium text-base md:text-lg">
                                                    <span className="shrink-0 text-foreground">→</span>
                                                    <span>Implementing robust penetration testing methodologies to identify vulnerabilities.</span>
                                                </li>
                                                <li className="flex items-start gap-3 text-foreground/90 font-medium text-base md:text-lg">
                                                    <span className="shrink-0 text-foreground">→</span>
                                                    <span>Ensuring comprehensive application security and resilient codebases.</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
