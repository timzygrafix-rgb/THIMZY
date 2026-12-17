import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_LINKS = [
  { label: "EMAIL", value: "thimzydezigns@gmail.com", detail: "Send an email", href: "mailto:thimzydezigns@gmail.com", icon: "email" },
  { label: "WHATSAPP", value: "08138109673", detail: "Start a direct conversation", href: "https://wa.me/2348138109673", icon: "whatsapp" },
  { label: "FACEBOOK", value: "thimzydeazigns", detail: "Connect on Facebook", href: "https://www.facebook.com/thimzydeazigns", icon: "facebook" },
  { label: "TIKTOK", value: "@thimzydezigns", detail: "Watch creative moments", href: "https://www.tiktok.com/@thimzydezigns?is_from_webapp=1&sender_device=pc", icon: "tiktok" },
  { label: "X (TWITTER)", value: "@thimzydezigns", detail: "Follow the conversation", href: "https://x.com/thimzydezigns", icon: "x" },
  { label: "INSTAGRAM", value: "@thimzydezigns", detail: "Explore visual work", href: "https://www.instagram.com/thimzydezigns/", icon: "instagram" },
];

function BrandIcon({ name }: { name: string }) {
  const shared = { viewBox: "0 0 24 24", fill: "none", "aria-hidden": true as const };
  if (name === "email") return <svg {...shared}><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8"/><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  if (name === "whatsapp") return <svg {...shared}><circle cx="12" cy="11.7" r="8.2" stroke="currentColor" strokeWidth="1.7"/><path d="m5.7 18-1.1 3.1 3.4-1.1M9 8.2c.5 2.5 2.4 4.5 5 5.1l1.4-1.4 2 .9c.3.1.4.4.3.7-.4 1.3-1.6 2-3 1.8-4.1-.6-7.5-4-8.1-8.1-.2-1.3.5-2.6 1.8-3 .3-.1.6 0 .7.3l.9 2L9 8.2Z" fill="currentColor"/></svg>;
  if (name === "facebook") return <svg {...shared}><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M13.4 20v-7h2.4l.4-2.8h-2.8V8.4c0-.8.2-1.3 1.4-1.3h1.5V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v1.8H7.7V13h2.5v7h3.2Z" fill="#080808"/></svg>;
  if (name === "tiktok") return <svg {...shared}><path d="M15.6 3c.3 2.1 1.5 3.5 3.7 3.7v3.1a8 8 0 0 1-3.7-1.1v6.1a6.3 6.3 0 1 1-5.5-6.2v3.3a3.1 3.1 0 1 0 2.3 3V3h3.2Z" fill="currentColor"/></svg>;
  if (name === "x") return <svg {...shared}><path d="M18.9 3h2.8l-6.2 7.1 7.3 10.9h-5.7l-4.5-6.7-5.8 6.7H4l6.7-7.7L3.7 3h5.9l4.1 6.1L18.9 3Zm-1 16.1h1.5L8.3 4.8H6.7l11.2 14.3Z" fill="currentColor"/></svg>;
  return <svg {...shared}><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.8"/><circle cx="17.7" cy="6.5" r="1.1" fill="currentColor"/></svg>;
}

export default function ConnectWithThimzySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mobile = window.matchMedia("(max-width: 650px)").matches;
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top 74%", toggleActions: "play none none reverse" },
      });
      timeline
        .fromTo(".connect-topline", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .45, ease: "power3.out" })
        .fromTo(".connect-word", { autoAlpha: 0, yPercent: 70, z: mobile ? -24 : -75, rotateX: mobile ? -7 : -16, rotateY: mobile ? 0 : 4 }, { autoAlpha: 1, yPercent: 0, z: 0, rotateX: 0, rotateY: 0, duration: .72, stagger: .075, ease: "power3.out" }, "-=.08")
        .fromTo(".connect-support", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .5, ease: "power3.out" }, "-=.18")
        .fromTo(".connect-card", { autoAlpha: 0, y: 28, z: mobile ? 0 : -45, rotateX: mobile ? 0 : 7, rotateY: mobile ? 0 : -5, scale: .96 }, { autoAlpha: 1, y: 0, z: 0, rotateX: 0, rotateY: 0, scale: 1, duration: .62, stagger: .1, ease: "power3.out" }, "-=.12")
        .fromTo(".connect-logo-wrap", { autoAlpha: 0, y: 26, z: mobile ? -25 : -90, rotateX: mobile ? 4 : 12, scale: .92 }, { autoAlpha: 1, y: 0, z: 0, rotateX: 0, scale: 1, duration: .9, ease: "power3.out" }, "-=.15")
        .fromTo(".connect-glow", { x: -50, autoAlpha: .35 }, { x: 50, autoAlpha: 1, duration: 1.3, ease: "sine.inOut" }, "-=.7");
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section className="connect-section" id="connect" ref={sectionRef}>
      <div className="connect-glow" aria-hidden="true" />
      <div className="connect-container">
        <div className="connect-topline"><span>10 / THE CONNECTION</span><span>THIMZY DEZIGNS</span></div>
        <div className="connect-main">
          <div className="connect-copy-column">
            <span className="connect-kicker">LET'S KEEP THE CONVERSATION GOING</span>
            <h2 className="connect-heading" aria-label="LET'S STAY CONNECTED.">
              <span className="connect-heading-line">{["LET'S", "STAY"].map((word) => <span className="connect-word" key={word}>{word}</span>)}</span>
              <span className="connect-heading-line">{["CONNECTED."].map((word) => <span className="connect-word connect-heading-accent" key={word}>{word}</span>)}</span>
            </h2>
            <p className="connect-support">Have a project in mind, want to collaborate, or simply love what I create? I'd love to hear from you.</p>
            <div className="connect-links" aria-label="Contact and social media">
              {SOCIAL_LINKS.map((link) => (
                <a className={`connect-card connect-card--${link.icon}`} href={link.href} key={link.label} target="_blank" rel="noopener noreferrer" aria-label={`${link.label}: ${link.detail} (opens in a new tab)`}>
                  <span className="connect-card-icon"><BrandIcon name={link.icon} /></span>
                  <span className="connect-card-copy"><span className="connect-card-name">{link.label}</span><span className="connect-card-value">{link.value}</span><span className="connect-card-detail">{link.detail}</span></span>
                  <span className="connect-card-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <div className="connect-logo-wrap" aria-label="THIMZY DEZIGNS closing mark">
            <span className="connect-orbit connect-orbit--outer" aria-hidden="true" />
            <span className="connect-orbit connect-orbit--inner" aria-hidden="true" />
            <img src="/thimzy-logo.png" alt="THIMZY DEZIGNS" loading="lazy" />
            <span className="connect-logo-caption">CREATIVE THINKER / VISUAL STORYTELLER</span>
          </div>
        </div>
        <footer className="connect-footer"><span className="connect-footer-brand">THIMZY DEZIGNS</span><span className="connect-footer-tagline">Turning Creativity Into Impact.</span><span>© 2026 THIMZY DEZIGNS. ALL RIGHTS RESERVED.</span></footer>
      </div>
    </section>
  );
}
