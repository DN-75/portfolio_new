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
            <div className="container mx-auto max-w-5xl">
                <div className="relative pl-6 md:pl-[300px]">
                    {/* Vertical Timeline Line */}
                    <div className="absolute left-[8px] md:left-[280px] top-2 bottom-2 w-[2px] bg-foreground"></div>

                    {/* Section Title */}
                    <div className="mb-12 md:mb-0 md:absolute md:right-[calc(100%-250px)] md:top-0 md:text-right text-5xl md:text-7xl font-black tracking-tighter uppercase text-foreground z-10">
                        EXPERIENCE
                    </div>

                    {/* Timeline Items */}
                    <div className="space-y-16 reveal-init delay-200">
                        {experiences.map((exp, idx) => {
                            const isFirst = idx === 0;
                            return (
                                <div key={exp.id} className="relative">
                                    {/* Timeline Node */}
                                    {isFirst ? (
                                        <div className="absolute left-[5px] md:left-[-63px] w-2 h-4 border-2 border-foreground bg-background z-10 top-[8px]"></div>
                                    ) : (
                                        <div className="absolute left-[3px] md:left-[-65px] w-3 h-3 bg-foreground z-10 top-[10px]"></div>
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
        </section>
    );
}
