import { ArrowRight, BookOpen } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const blogPosts = [
    {
        id: 1,
        title: "UNDERSTANDING WEB APPLICATION FIREWALLS",
        excerpt: "A deep dive into how WAFs protect your applications from common vulnerabilities and zero-day exploits.",
        date: "OCT 24, 2025",
        readTime: "5 MIN READ"
    },
    {
        id: 2,
        title: "MODERN STATE MANAGEMENT IN REACT",
        excerpt: "Comparing Context API, Redux Toolkit, and Zustand for building scalable frontend architectures.",
        date: "NOV 12, 2025",
        readTime: "7 MIN READ"
    }
];

export default function BlogSection() {
    const revealRef = useScrollReveal();
    // Placeholder link for your actual blog site
    const blogUrl = "#";

    return (
        <section id="blog" className="py-24 px-4 border-t-2 border-foreground bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
            <div className="container mx-auto max-w-5xl">
                <div className="mb-16 reveal-init delay-100">
                    <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase text-foreground">
                        JOURNAL & THOUGHTS
                    </h2>
                    <p className="mt-6 text-foreground font-medium text-lg max-w-2xl">
                        I write about web development, penetration testing, and my journey in tech.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 reveal-init delay-200 mb-16">
                    {blogPosts.map((post) => (
                        <a 
                            key={post.id} 
                            href={blogUrl} 
                            target="_blank" 
                            rel="noreferrer"
                            className="bg-white border-2 border-foreground p-8 neo-shadow flex flex-col group hover:-translate-y-1 hover:-translate-x-1 transition-transform"
                        >
                            <div className="flex items-center justify-between mb-6 pb-6 border-b-2 border-foreground text-xs font-bold tracking-widest text-foreground uppercase">
                                <span>{post.date}</span>
                                <span className="flex items-center gap-2">
                                    <BookOpen size={16} strokeWidth={2.5} />
                                    {post.readTime}
                                </span>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-black mb-4 uppercase tracking-tighter text-foreground group-hover:underline">
                                {post.title}
                            </h3>
                            <p className="text-foreground font-medium leading-relaxed flex-grow mb-8">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center font-black uppercase tracking-widest text-sm text-foreground">
                                READ ARTICLE <ArrowRight size={20} strokeWidth={3} className="ml-2 transform group-hover:translate-x-2 transition-transform" />
                            </div>
                        </a>
                    ))}
                </div>

                <div className="reveal-init delay-300">
                    <a href={blogUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-foreground text-background font-bold uppercase text-sm tracking-widest py-4 px-8 neo-border neo-shadow hover:translate-y-1 hover:translate-x-1 hover:shadow-none transition-all w-full md:w-auto justify-center">
                        VISIT FULL BLOG <ArrowRight size={20} strokeWidth={3} />
                    </a>
                </div>
            </div>
        </section>
    );
};
