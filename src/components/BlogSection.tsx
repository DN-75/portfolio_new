import { ArrowRight, BookOpen } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const blogPosts = [
    {
        id: 1,
        title: "Understanding Web Application Firewalls",
        excerpt: "A deep dive into how WAFs protect your applications from common vulnerabilities and zero-day exploits.",
        date: "Oct 24, 2025",
        readTime: "5 min read"
    },
    {
        id: 2,
        title: "Modern State Management in React",
        excerpt: "Comparing Context API, Redux Toolkit, and Zustand for building scalable frontend architectures.",
        date: "Nov 12, 2025",
        readTime: "7 min read"
    }
];

export default function BlogSection() {
    const revealRef = useScrollReveal();
    // Placeholder link for your actual blog site
    const blogUrl = "#";

    return (
        <section id="blog" className="py-24 px-4 border-t border-border bg-secondary/30" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-6xl">
                <div className="mb-16 text-center reveal-init delay-100">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
                        Journal & Thoughts
                    </h2>
                    <div className="w-16 h-1 bg-foreground mx-auto mt-4"></div>
                    <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
                        I write about web development, penetration testing, and my journey in tech.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal-init delay-200 mb-12">
                    {blogPosts.map((post) => (
                        <a 
                            key={post.id} 
                            href={blogUrl} 
                            target="_blank" 
                            rel="noreferrer"
                            className="bg-card border border-border p-8 rounded-lg card-hover flex flex-col group"
                        >
                            <div className="flex items-center justify-between mb-4 text-sm font-bold tracking-widest text-muted-foreground uppercase">
                                <span>{post.date}</span>
                                <span className="flex items-center gap-2">
                                    <BookOpen size={14} />
                                    {post.readTime}
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary/70 transition-colors">
                                {post.title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed flex-grow mb-6">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto pt-4 border-t border-border flex items-center font-bold uppercase tracking-widest text-sm text-foreground group-hover:text-primary/70 transition-colors">
                                Read Article <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                            </div>
                        </a>
                    ))}
                </div>

                <div className="text-center reveal-init delay-300">
                    <a href={blogUrl} target="_blank" rel="noreferrer" className="cosmic-button inline-flex items-center gap-2">
                        Visit My Full Blog <ArrowRight size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
};
