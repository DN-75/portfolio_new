import {cn} from "../lib/utils";
import {Menu, X} from "lucide-react";
import {useState} from "react";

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
                    "py-4 bg-background border-b border-border"
                )}
            >
                <div className="container flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        <a
                            className="text-lg font-bold text-foreground tracking-tight uppercase"
                            href="#hero"
                        >
                            DN Portfolio
                        </a>

                        {/* desktop nav */}
                        <div className="hidden md:flex space-x-6">
                            {navItems.map((item, key) => (
                                <a
                                    key={key}
                                    href={item.href}
                                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:block">
                        <a href="/CV.pdf" download className="cosmic-button py-2 px-5 text-xs">
                            Resume
                        </a>
                    </div>

                    {/* mobile nav button */}
                    <button
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="md:hidden p-2 text-foreground z-50 relative"
                        aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
                    >
                        {isMenuOpen ? <X size={24}/> : <Menu size={24}/>}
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
                                className="text-foreground hover:text-primary transition-colors duration-300"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item.name}
                            </a>
                        ))}
                        <a href="/CV.pdf" download className="mt-4 text-lg font-medium border-b border-foreground pb-1 inline-block w-max mx-auto">
                            Download Resume
                        </a>
                    </div>
                </div>
            )}
        </>
    );
};


