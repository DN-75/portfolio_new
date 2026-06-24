import { useScrollReveal } from "../hooks/useScrollReveal";

const experiences = [
    {
        id: 4,
        role: "WEB DEVELOPER (PART-TIME INTERN)",
        company: "PALXI",
        period: "2026 - PRESENT",
        bullets: [
            "Working as a web developer in Palxi as a part-time intern."
        ]
    },
    {
        id: 1,
        role: "WEB DEVELOPER",
        company: "MORA SPIRIT CLUB",
        period: "2026 - PRESENT",
        bullets: [
            "Working as a web developer for the Mora Spirit Club of University of Moratuwa."
        ]
    },
    {
        id: 2,
        role: "WEB DEVELOPER",
        company: "TEAM FALCONE",
        period: "2026 - PRESENT",
        bullets: [
            "Working as a web developer in Team Falcone, University of Moratuwa."
        ]
    },
    {
        id: 3,
        role: "EDITOR",
        company: "IEEE SIGNAL PROCESSING SOCIETY",
        period: "PAST",
        bullets: [
            "Worked as an editor in the IEEE Signal Processing Society, University of Moratuwa."
        ]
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
                        <div className="space-y-6 reveal-init delay-200">
                            {experiences.map((exp) => {
                                return (
                                    <div key={exp.id} className="relative">
                                        {/* Timeline Node */}
                                        <div className="absolute left-[-38px] lg:left-[-70px] w-3 h-3 bg-foreground z-20 top-[10px]"></div>

                                        {/* Content */}
                                        <div className="space-y-4">
                                            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-foreground leading-tight">
                                                {exp.role}
                                            </h3>
                                            
                                            <div>
                                                <span className="inline-block border-2 border-foreground bg-background text-foreground font-bold text-xs md:text-sm px-3 py-1 uppercase rounded-sm neo-shadow-sm">
                                                    {exp.company} • {exp.period}
                                                </span>
                                            </div>
                                            
                                            <ul className="space-y-3 pt-2">
                                                {exp.bullets.map((bullet, i) => (
                                                    <li key={i} className="flex items-start gap-3 text-foreground/90 font-medium text-base md:text-lg">
                                                        <span className="shrink-0 text-foreground">→</span>
                                                        <span>{bullet}</span>
                                                    </li>
                                                ))}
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
