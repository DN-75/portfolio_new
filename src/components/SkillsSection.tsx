import { Code, Shield, Wrench, Users } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const skillCategories = [
    {
        title: "Web Development",
        icon: <Code className="h-6 w-6" />,
        skills: ["HTML/CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS", "Next.js"]
    },
    {
        title: "Cybersecurity",
        icon: <Shield className="h-6 w-6" />,
        skills: ["Network Security", "Ethical Hacking", "Penetration Testing", "Vulnerability Assessment", "Cryptography Basics"]
    },
    {
        title: "Tools",
        icon: <Wrench className="h-6 w-6" />,
        skills: ["Git/GitHub", "Pycharm", "Wireshark", "VS Code", "Kali Linux", "Burp Suite", "Metasploit"]
    },
    {
        title: "Soft Skills",
        icon: <Users className="h-6 w-6" />,
        skills: ["Team Work", "Communication", "Problem Solving", "Time Management"]
    }
];

export default function SkillsSection() {
    const revealRef = useScrollReveal();

    return (
        <section id="skills" className="py-24 px-4 border-t border-border bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-5xl">
                <div className="mb-16 text-center reveal-init delay-100">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
                        Skills & Tech
                    </h2>
                    <div className="w-16 h-1 bg-foreground mx-auto mt-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 reveal-init delay-200">
                    {skillCategories.map((category, idx) => (
                        <div 
                            key={idx}
                            className="bg-card border border-border p-8 rounded-lg card-hover"
                        >
                            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border">
                                <div className="p-2 rounded-md bg-secondary text-foreground border border-border">
                                    {category.icon}
                                </div>
                                <h3 className="text-xl font-bold uppercase tracking-tight">{category.title}</h3>
                            </div>
                            
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, skillIdx) => (
                                    <span 
                                        key={skillIdx}
                                        className="px-3 py-1 text-sm font-medium border border-border rounded-md bg-secondary/50 text-foreground"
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