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
                <div className="mb-16 reveal-init delay-100">
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase text-foreground">
                        EXPERIENCE
                    </h2>
                </div>

                <div className="space-y-12 reveal-init delay-200">
                    {experiences.map((exp) => (
                        <div key={exp.id} className="bg-white border-2 border-foreground p-8 neo-shadow transition-transform hover:-translate-y-1 hover:-translate-x-1">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6 pb-6 border-b-2 border-foreground">
                                <div>
                                    <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-2">{exp.role}</h3>
                                    <h4 className="text-lg md:text-xl font-bold uppercase tracking-widest text-foreground">{exp.company}</h4>
                                </div>
                                <span className="px-4 py-2 border-2 border-foreground bg-foreground text-background text-xs font-bold uppercase tracking-widest shrink-0 neo-shadow-sm">
                                    {exp.period}
                                </span>
                            </div>
                            <p className="font-medium text-foreground text-base leading-relaxed">
                                {exp.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
