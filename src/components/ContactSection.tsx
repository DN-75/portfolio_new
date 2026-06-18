import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { useToast } from "../hooks/use-toast";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const revealRef = useScrollReveal();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      toast({
        title: "MESSAGE SENT!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 border-t-2 border-foreground bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start reveal-init delay-200">
          
          {/* Left Column: Header, Text, Social Buttons */}
          <div className="lg:col-span-5 space-y-8">
            <h2 
              className="text-5xl md:text-6xl font-black tracking-tight uppercase text-foreground leading-none"
              // style={{ textShadow: '2px 2px 0px hsl(var(--background)), 4px 4px 0px hsl(var(--foreground))' }}
            >
              GET IN <br /> TOUCH
            </h2>

            <div className="border-l-[3px] border-foreground pl-6 py-1">
              <p className="text-foreground font-medium text-lg leading-relaxed">
                Whether you have a question about my work, a potential project, or just want to discuss cybersecurity and web development, my inbox is always open. I'll try my best to get back to you!
              </p>
            </div>

            {/* Social Squares */}
            <div className="flex gap-4 pt-4">
              <a 
                href="https://github.com/DN-75" 
                target="_blank" 
                rel="noreferrer" 
                className="w-12 h-12 border-[3px] border-foreground bg-white flex items-center justify-center neo-shadow-sm hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all duration-200 cursor-pointer"
                aria-label="GitHub"
              >
                <FaGithub size={20} className="text-foreground" />
              </a>
              <a 
                href="https://www.linkedin.com/in/dineth-nimsara/" 
                target="_blank" 
                rel="noreferrer" 
                className="w-12 h-12 border-[3px] border-foreground bg-white flex items-center justify-center neo-shadow-sm hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all duration-200 cursor-pointer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} className="text-foreground" />
              </a>
              <a 
                href="mailto:dineth75nimsara75@gmail.com" 
                className="w-12 h-12 border-[3px] border-foreground bg-white flex items-center justify-center neo-shadow-sm hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all duration-200 cursor-pointer"
                aria-label="Email"
              >
                <FaEnvelope size={20} className="text-foreground" />
              </a>
              <a 
                href="https://wa.me/94741214833" 
                target="_blank" 
                rel="noreferrer" 
                className="w-12 h-12 border-[3px] border-foreground bg-white flex items-center justify-center neo-shadow-sm hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all duration-200 cursor-pointer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp size={22} className="text-foreground" />
              </a>
            </div>
          </div>

          {/* Right Column: Message Form Card */}
          <div className="lg:col-span-7 bg-background/90 border-[3px] border-foreground p-8 md:p-10 neo-shadow">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs md:text-sm font-bold tracking-widest text-foreground uppercase block">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full p-4 bg-white border-2 border-foreground shadow-[3px_3px_0px_#000] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all font-medium text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs md:text-sm font-bold tracking-widest text-foreground uppercase block">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="john@example.cc"
                    className="w-full p-4 bg-white border-2 border-foreground shadow-[3px_3px_0px_#000] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all font-medium text-foreground"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-xs md:text-sm font-bold tracking-widest text-foreground uppercase block">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="Project Inquiry"
                  className="w-full p-4 bg-white border-2 border-foreground shadow-[3px_3px_0px_#000] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all font-medium text-foreground"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-xs md:text-sm font-bold tracking-widest text-foreground uppercase block">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Hello..."
                  className="w-full p-4 bg-white border-2 border-foreground shadow-[3px_3px_0px_#000] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none transition-all font-medium text-foreground resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-foreground text-background font-black uppercase text-sm tracking-widest py-4 border-2 border-foreground hover:bg-background hover:text-foreground transition-all duration-200 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}