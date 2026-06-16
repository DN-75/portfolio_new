import { useScrollReveal } from "../hooks/useScrollReveal";

const experiences = [
    {
        id: 1,
        role: "Web Developer & Penetration Tester",
        company: "Freelance",
        period: "2022 - Present",
        description: "Specializing in building fast, intuitive, and scalable web interfaces using modern front-end technologies while bringing a strong background in penetration testing to identify vulnerabilities and ensure application security.",
    }
];

export default function ExperienceSection() {
    const revealRef = useScrollReveal();

    return (
        <section id="experience" className="py-24 px-4 border-t border-border bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-4xl">
                <div className="mb-16 text-center reveal-init delay-100">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
                        Experience
                    </h2>
                    <div className="w-16 h-1 bg-foreground mx-auto mt-4"></div>
                </div>

                <div className="space-y-12 reveal-init delay-200">
                    {experiences.map((exp) => (
                        <div key={exp.id} className="relative pl-8 md:pl-0">
                            <div className="md:grid md:grid-cols-5 md:gap-8 items-start">
                                <div className="hidden md:block md:col-span-1 text-right pt-1">
                                    <span className="text-sm font-bold tracking-widest text-muted-foreground uppercase">
                                        {exp.period}
                                    </span>
                                </div>
                                <div className="md:col-span-4 relative md:pl-8 md:border-l border-border">
                                    <div className="absolute left-[-5px] md:left-[-5px] top-2 w-2 h-2 rounded-full bg-foreground hidden md:block"></div>
                                    <div className="md:hidden mb-2">
                                        <span className="text-sm font-bold tracking-widest text-muted-foreground uppercase">
                                            {exp.period}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
                                    <h4 className="text-lg text-muted-foreground mb-4 font-medium">{exp.company}</h4>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
