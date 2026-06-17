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
            <div className="container mx-auto max-w-4xl">
                {/* Section Title */}
                <div className="mb-12 reveal-init delay-100">
                    <h2 
                        className="text-5xl md:text-6xl font-black tracking-tight uppercase text-foreground"
                        // style={{ textShadow: '2px 2px 0px hsl(var(--background)), 4px 4px 0px hsl(var(--foreground))' }}
                    >
                        EDUCATION
                    </h2>
                </div>

                {/* Education Card */}
                <div className="reveal-init delay-200">
                    {education.map((edu) => (
                        <div 
                            key={edu.id} 
                            className="bg-background/90 border-[3px] border-foreground p-8 md:p-10 neo-shadow transition-all duration-300 hover:translate-x-[6px] hover:translate-y-[6px] hover:shadow-none cursor-default"
                        >
                            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6 pb-6 border-b-[3px] border-foreground">
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-foreground mb-2 leading-tight">
                                        {edu.degree}
                                    </h3>
                                    <h4 className="text-sm md:text-base font-bold uppercase tracking-widest text-foreground/80">
                                        {edu.institution}
                                    </h4>
                                </div>
                                <span className="px-4 py-2 border-2 border-foreground bg-foreground text-background text-xs font-bold uppercase tracking-widest shrink-0 neo-shadow-sm">
                                    {edu.period}
                                </span>
                            </div>
                            <p className="font-medium text-foreground text-base md:text-lg leading-relaxed">
                                {edu.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
