import { useScrollReveal } from "../hooks/useScrollReveal";

const education = [
    {
        id: 1,
        institution: "University of Moratuwa",
        degree: "B.Sc. Engineering (Hons) in Computer Science and Engineering",
        period: "Current",
        description: "Undergraduate student focusing on core computer science principles, software engineering, and cybersecurity.",
    }
];

export default function EducationSection() {
    const revealRef = useScrollReveal();

    return (
        <section id="education" className="py-24 px-4 border-t border-border bg-secondary/30" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-4xl">
                <div className="mb-16 text-center reveal-init delay-100">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
                        Education
                    </h2>
                    <div className="w-16 h-1 bg-foreground mx-auto mt-4"></div>
                </div>

                <div className="space-y-8 reveal-init delay-200">
                    {education.map((edu) => (
                        <div key={edu.id} className="bg-card border border-border p-8 rounded-lg card-hover">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold mb-1">{edu.institution}</h3>
                                    <h4 className="text-lg text-muted-foreground font-medium">{edu.degree}</h4>
                                </div>
                                <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest rounded-full self-start">
                                    {edu.period}
                                </span>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                                {edu.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
