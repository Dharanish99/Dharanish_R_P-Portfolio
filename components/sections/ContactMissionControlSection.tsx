"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { siteConfig } from "@/lib/constants/site";
import { createScrollObserver } from "@/lib/animation/scrollObserver";
import { useReducedMotion } from "@/components/providers/ReducedMotionProvider";
import CommandConsole from "@/components/visuals/CommandConsole";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils/cn";

type SubmitStatus = "idle" | "sending" | "sent";

export default function ContactMissionControlSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) {
      setIsVisible(true);
      return;
    }

    const observer = createScrollObserver(sectionRef.current, () => {
      setIsVisible(true);
    }, { threshold: 0.05 });

    return () => observer.disconnect();
  }, [reducedMotion]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitStatus("sending");

    // Simulate send animation
    setTimeout(() => {
      setSubmitStatus("sent");

      // Open mailto as fallback
      const subject = `Contact from ${formData.name}`;
      const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
      const mailtoLink = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(mailtoLink, "_blank");
    }, 1500);
  }, [formData]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-16 md:py-24 lg:py-32 px-4 sm:px-6 md:px-12 lg:px-20 bg-dark"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-5xl mx-auto">
        <SectionLabel number="08" title="Contact" className="!text-muted/60" />

        <h2
          id="contact-heading"
          className={cn(
            "text-background mb-4 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          )}
          style={{ fontSize: "var(--section-title)" }}
        >
          Mission Control
        </h2>

        <p
          className={cn(
            "text-muted text-base sm:text-lg max-w-xl mb-8 sm:mb-12 transition-all duration-1000 delay-200",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          Ready to build intelligent systems that work beyond the notebook.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {/* Left: Command console + contact links */}
          <div className="space-y-6 sm:space-y-8">
            <CommandConsole isVisible={isVisible} />

            {/* Communication channels */}
            <div
              className={cn(
                "space-y-3 sm:space-y-4 transition-all duration-1000 delay-500",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              <h3 className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-muted/60 mb-3 sm:mb-4">
                Communication Channels
              </h3>

              {[
                { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}`, icon: "✉" },
                { label: "LinkedIn", value: "LinkedIn Profile", href: siteConfig.linkedin, icon: "🔗" },
                { label: "GitHub", value: "GitHub Profile", href: siteConfig.github, icon: "⚙" },
              ].map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 sm:gap-4 p-3 rounded-sm border border-border/20 hover:border-accent/40 transition-all duration-300 group min-h-[48px]"
                >
                  <span className="text-base sm:text-lg" role="img" aria-hidden="true">
                    {channel.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-muted/50">
                      {channel.label}
                    </div>
                    <div className="text-xs sm:text-sm text-background/80 group-hover:text-accent transition-colors truncate">
                      {channel.value}
                    </div>
                  </div>
                  <div className="ml-auto text-muted/30 group-hover:text-accent transition-colors flex-shrink-0">
                    →
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact form */}
          <form
            onSubmit={handleSubmit}
            className={cn(
              "space-y-5 sm:space-y-6 transition-all duration-1000 delay-300",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-[10px] uppercase tracking-widest text-muted/60 mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full bg-transparent border-b border-border/30 py-3 text-background text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-muted/30 min-h-[44px]"
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-[10px] uppercase tracking-widest text-muted/60 mb-2"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                className="w-full bg-transparent border-b border-border/30 py-3 text-background text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-muted/30 min-h-[44px]"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-widest text-muted/60 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                className="w-full bg-transparent border-b border-border/30 py-3 text-background text-sm focus:border-accent focus:outline-none transition-colors placeholder:text-muted/30 resize-none min-h-[100px]"
                placeholder="Your message..."
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={submitStatus !== "idle"}
              className={cn(
                "w-full py-4 rounded-sm font-mono text-xs sm:text-sm uppercase tracking-widest",
                "transition-all duration-500 min-h-[52px]",
                "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark",
                submitStatus === "idle"
                  ? "bg-accent text-background hover:bg-accent/90 active:scale-[0.98]"
                  : submitStatus === "sending"
                    ? "bg-gold/20 text-gold border border-gold/30"
                    : "bg-accent/20 text-accent border border-accent/30"
              )}
            >
              {submitStatus === "idle" && "Launch Message"}
              {submitStatus === "sending" && "Signal Transmitting..."}
              {submitStatus === "sent" && "✓ Mission Launched"}
            </button>

            {/* Status announcer for screen readers */}
            <div aria-live="polite" className="sr-only">
              {submitStatus === "sending" && "Sending your message..."}
              {submitStatus === "sent" && "Message sent successfully. Opening email client."}
            </div>
          </form>
        </div>

        {/* Footer */}
        <footer
          className={cn(
            "mt-16 sm:mt-24 pt-6 sm:pt-8 border-t border-border/15 text-center transition-all duration-1000",
            isVisible ? "opacity-100" : "opacity-0"
          )}
          style={{ transitionDelay: "1s" }}
        >
          <p className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-muted/40">
            Designed & Built by {siteConfig.name} · {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </section>
  );
}
