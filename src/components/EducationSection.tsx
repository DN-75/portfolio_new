import { useScrollReveal } from "../hooks/useScrollReveal";

const education = [
    {
        id: 1,
        institution: "UNIVERSITY OF MORATUWA",
        degree: "B.SC. ENGINEERING (HONS) IN COMPUTER SCIENCE AND ENGINEERING",
        period: "CURRENT",
        description: "Undergraduate student focusing on core computer science principles, software engineering, and cybersecurity.",
    }
];

export default function EducationSection() {
    const revealRef = useScrollReveal();

    return (
        <section id="education" className="py-24 px-4 border-t-2 border-foreground bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-0 relative">
                    
                    {/* Left Column: Title (sticky on desktop, normal flow on mobile) */}
                    <div className="col-span-1 md:col-span-5 text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter uppercase text-foreground text-left md:text-right pr-0 md:pr-6 md:sticky md:top-24 mb-12 md:mb-0 md:translate-x-[12px] z-10 select-none">
                        EDUCATION
                    </div>

                    {/* Right Column: Timeline Content */}
                    <div className="col-span-1 md:col-span-7 relative pl-8 md:pl-16 py-2 space-y-16">
                        {/* Vertical Timeline Line */}
                        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-foreground"></div>

                        {/* Timeline Items */}
                        <div className="space-y-16 reveal-init delay-200">
                            {education.map((edu, idx) => {
                                const isFirst = idx === 0;
                                return (
                                    <div key={edu.id} className="relative">
                                        {/* Timeline Node */}
                                        {isFirst ? (
                                            <div className="absolute left-[-36px] md:left-[-68px] w-2 h-4 border-2 border-foreground bg-background z-20 top-[8px]"></div>
                                        ) : (
                                            <div className="absolute left-[-38px] md:left-[-70px] w-3 h-3 bg-foreground z-20 top-[10px]"></div>
                                        )}

                                        {/* Content */}
                                        <div className="space-y-4">
                                            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-foreground leading-tight">
                                                {edu.degree}
                                            </h3>
                                            
                                            <div>
                                                <span className="inline-block border-2 border-foreground bg-white text-foreground font-bold text-xs md:text-sm px-3 py-1 uppercase rounded-sm neo-shadow-sm">
                                                    {edu.institution} • {edu.period}
                                                </span>
                                            </div>
                                            
                                            <ul className="space-y-3 pt-2">
                                                <li className="flex items-start gap-3 text-foreground/90 font-medium text-base md:text-lg">
                                                    <span className="shrink-0 text-foreground">→</span>
                                                    <span>Undergraduate student focusing on core computer science and engineering principles.</span>
                                                </li>
                                                <li className="flex items-start gap-3 text-foreground/90 font-medium text-base md:text-lg">
                                                    <span className="shrink-0 text-foreground">→</span>
                                                    <span>Specializing in software engineering and offensive/defensive cybersecurity.</span>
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
