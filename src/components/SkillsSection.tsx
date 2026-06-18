import { Code, Shield, Wrench, Users } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const skillCategories = [
    {
        title: "WEB DEV",
        icon: <Code className="h-8 w-8" strokeWidth={2.5} />,
        skills: ["HTML/CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Next.js", "Java", "C++", "Express.js", "PostgreSQL", "Supabase"]
    },
    {
        title: "CYBERSECURITY",
        icon: <Shield className="h-8 w-8" strokeWidth={2.5} />,
        skills: ["Network Security", "Ethical Hacking", "Penetration Testing", "Vulnerability Assessment", "Cryptography", "Digital Forensics"]
    },
    {
        title: "TOOLS",
        icon: <Wrench className="h-8 w-8" strokeWidth={2.5} />,
        skills: ["Git/GitHub", "Pycharm", "Wireshark", "VS Code", "Kali Linux", "Burp Suite", "Metasploit", "SQLMap", "Nmap", "Docker"]
    },
    {
        title: "SOFT SKILLS",
        icon: <Users className="h-8 w-8" strokeWidth={2.5} />,
        skills: ["Team Work", "Communication", "Problem Solving", "Time Management", "Creative Thinking"]
    }
];

export default function SkillsSection() {
    const revealRef = useScrollReveal();

    return (
        <section id="skills" className="py-24 px-4 border-t-2 border-foreground bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-5xl">
                <div className="mb-16 reveal-init delay-100">
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase text-foreground">
                        SKILLS & TECH
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 reveal-init delay-200">
                    {skillCategories.map((category, idx) => (
                        <div 
                            key={idx}
                            className="bg-background border-2 border-foreground p-8 neo-shadow transition-transform hover:-translate-y-1 hover:-translate-x-1"
                        >
                            <div className="flex items-center gap-4 mb-6 pb-6 border-b-2 border-foreground">
                                <div className="text-foreground">
                                    {category.icon}
                                </div>
                                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-foreground">{category.title}</h3>
                            </div>
                            
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill, skillIdx) => (
                                    <span 
                                        key={skillIdx}
                                        className="px-4 py-2 text-xs md:text-sm font-bold tracking-widest uppercase border-2 border-foreground bg-neutral-50 text-foreground"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};