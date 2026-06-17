import {
  Send,
} from "lucide-react";
import { cn } from "../lib/utils";
import { useToast } from "../hooks/use-toast";
import { useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function ContactSection () {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const revealRef = useScrollReveal();

  const handleSubmit = (e: { preventDefault: () => void; }) => {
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
        <div className="mb-16 reveal-init delay-100">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase text-foreground">
            GET IN TOUCH
          </h2>
          <p className="mt-6 text-foreground font-medium text-lg max-w-2xl">
            Have a project in mind or want to collaborate? Feel free to reach out.
            I'm always open to discussing new opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 reveal-init delay-200">
          <div className="space-y-12">
            <div className="bg-background border-2 border-foreground p-8 neo-shadow">
              <h3 className="text-3xl font-black mb-8 uppercase tracking-tighter text-foreground">CONTACT INFO</h3>
              
              <div className="space-y-8">
                <div className="flex flex-col space-y-2">
                  <span className="text-sm font-bold tracking-widest text-foreground uppercase">Email</span>
                  <a
                    href="mailto:dineth75nimsara75@gmail.com"
                    className="text-lg font-bold text-foreground hover:underline transition-colors"
                  >
                    dineth75nimsara75@gmail.com
                  </a>
                </div>
                
                <div className="flex flex-col space-y-2">
                  <span className="text-sm font-bold tracking-widest text-foreground uppercase">Phone</span>
                  <a
                    href="tel:+94741214833"
                    className="text-lg font-bold text-foreground hover:underline transition-colors"
                  >
                    +94741214833
                  </a>
                </div>
                
                <div className="flex flex-col space-y-2">
                  <span className="text-sm font-bold tracking-widest text-foreground uppercase">Location</span>
                  <span className="text-lg font-bold text-foreground">
                    Galle, Sri Lanka
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-background border-2 border-foreground p-8 neo-shadow">
            <h3 className="text-3xl font-black mb-8 uppercase tracking-tighter text-foreground">SEND A MESSAGE</h3>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-bold tracking-widest text-foreground uppercase mb-2"
                >
                  YOUR NAME
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full p-4 bg-white neo-shadow-sm border-2 border-foreground focus:outline-none focus:ring-2 focus:ring-foreground transition-all font-medium text-foreground"
                  placeholder="Dineth Nimsara"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-bold tracking-widest text-foreground uppercase mb-2"
                >
                  YOUR EMAIL
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full p-4 bg-white neo-shadow-sm border-2 border-foreground focus:outline-none focus:ring-2 focus:ring-foreground transition-all font-medium text-foreground"
                  placeholder="john@gmail.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-bold tracking-widest text-foreground uppercase mb-2"
                >
                  YOUR MESSAGE
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full p-4 bg-white neo-shadow-sm border-2 border-foreground focus:outline-none focus:ring-2 focus:ring-foreground transition-all font-medium text-foreground resize-none"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "w-full flex items-center justify-center gap-3 bg-foreground text-background font-bold uppercase text-sm tracking-widest py-4 px-8 neo-border hover:translate-y-1 hover:scale-105 hover:bg-white hover:text-black cursor-pointer transition-all mt-4"
                )}
              >
                {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                <Send size={20} strokeWidth={2.5} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};