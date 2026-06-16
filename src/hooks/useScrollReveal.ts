import { useEffect, useRef } from "react";

interface ScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useScrollReveal({ threshold = 0.1, rootMargin = "0px" }: ScrollRevealOptions = {}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-active");
            entry.target.classList.remove("reveal-init");
            // Optional: stop observing once revealed
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    const currentRef = ref.current;
    if (currentRef) {
      // Find all elements with reveal-init class inside this ref, or the ref itself
      if (currentRef.classList.contains("reveal-init")) {
        observer.observe(currentRef);
      }
      
      const elementsToReveal = currentRef.querySelectorAll(".reveal-init");
      elementsToReveal.forEach((el) => observer.observe(el));
    }

    return () => {
      if (currentRef) {
        observer.disconnect();
      }
    };
  }, [threshold, rootMargin]);

  return ref;
}
