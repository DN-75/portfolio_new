import {cn} from "../lib/utils";
import {Menu, X} from "lucide-react";
import {useState} from "react";
import cvFile from "../assets/CV.pdf";

const navItems = [
    {name: "Home", href: "#hero"},
    {name: "About", href: "#about"},
    {name: "Skills", href: "#skills"},
    {name: "Projects", href: "#projects"},
    {name: "Blog", href: "#blog"},
    {name: "Contact", href: "#contact"},
];

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <nav
                className={cn(
                    "fixed top-0 w-full z-50 transition-all duration-300",
                    "py-2 bg-background border-b-2 border-border"
                )}
            >
                <div className="container flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <a href="#hero" className="flex items-center">
                            <img 
                                src="/logo.png" 
                                alt="DN Logo" 
                                className="h-[60px] object-contain mix-blend-multiply"
                            />
                        </a>

                        {/* desktop nav */}
                        <div className="hidden md:flex space-x-6">
                            {navItems.map((item, key) => (
                                <a
                                    key={key}
                                    href={item.href}
                                    className="text-sm font-bold uppercase text-foreground hover:bg-foreground hover:text-background px-3 py-1 transition-colors"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:block">
                        <a href={cvFile} download="Dineth_Nimsara_CV.pdf" className="bg-foreground text-background font-bold uppercase text-xs tracking-widest py-3 px-6 rounded-full hover:bg-background hover:text-foreground neo-border transition-colors">
                            Resume
                        </a>
                    </div>

                    {/* mobile nav button */}
                    <button
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="md:hidden p-2 text-foreground z-50 relative focus:outline-none"
                        aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                    >
                        {isMenuOpen ? <X size={28} strokeWidth={2.5}/> : <Menu size={28} strokeWidth={2.5}/>}
                    </button>
                </div>
            </nav>

            {/* mobile menu */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-background">
                    <div className="flex flex-col space-y-6 text-2xl font-bold text-center">
                        {navItems.map((item, key) => (
                            <a
                                key={key}
                                href={item.href}
                                className="text-foreground uppercase tracking-tight hover:bg-foreground hover:text-background px-4 py-2 transition-colors duration-300"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </a>
                        ))}
                        <a href={cvFile} download="Dineth_Nimsara_CV.pdf" className="mt-8 text-lg font-bold uppercase tracking-widest neo-border px-8 py-3 bg-foreground text-background hover:bg-background hover:text-foreground transition-colors inline-block w-max mx-auto">
                            Download Resume
                        </a>
                    </div>
                </div>
            )}
        </>
    );
};


