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
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setIsSubmitting(false);
    }, 1500);
  };
  
  return (
    <section id="contact" className="py-24 px-4 border-t border-border bg-background" ref={revealRef as React.RefObject<HTMLElement>}>
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 text-center reveal-init delay-100">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-foreground mx-auto mt-4"></div>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out.
            I'm always open to discussing new opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 reveal-init delay-200">
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-bold mb-6 uppercase tracking-tight">Contact Information</h3>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="pt-1">
                    <span className="text-sm font-bold tracking-widest text-muted-foreground uppercase">Email</span>
                  </div>
                  <div>
                    <a
                      href="mailto:dineth75nimsara75@gmail.com"
                      className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors border-b border-transparent hover:border-foreground pb-1"
                    >
                      dineth75nimsara75@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="pt-1">
                    <span className="text-sm font-bold tracking-widest text-muted-foreground uppercase">Phone</span>
                  </div>
                  <div>
                    <a
                      href="tel:+94741214833"
                      className="text-lg font-medium text-foreground hover:text-muted-foreground transition-colors border-b border-transparent hover:border-foreground pb-1"
                    >
                      +94741214833
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start space-x-6">
                  <div className="pt-1">
                    <span className="text-sm font-bold tracking-widest text-muted-foreground uppercase">Location</span>
                  </div>
                  <div>
                    <span className="text-lg font-medium text-foreground">
                      Galle, Sri Lanka
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6 uppercase tracking-tight">Send a Message</h3>

            <form className="space-y-8" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-bold tracking-widest text-muted-foreground uppercase mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full py-3 bg-transparent border-b border-border focus:border-foreground outline-none transition-colors text-foreground"
                  placeholder="Dineth Nimsara"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-bold tracking-widest text-muted-foreground uppercase mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full py-3 bg-transparent border-b border-border focus:border-foreground outline-none transition-colors text-foreground"
                  placeholder="john@gmail.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-bold tracking-widest text-muted-foreground uppercase mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full py-3 bg-transparent border-b border-border focus:border-foreground outline-none transition-colors text-foreground resize-none"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "cosmic-button w-full flex items-center justify-center gap-2 mt-4"
                )}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};