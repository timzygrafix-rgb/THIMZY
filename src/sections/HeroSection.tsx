import { useEffect, useRef, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from(".hero-eyebrow", { opacity: 0, y: 25, duration: .8 })
        .from(".hero-title-line", { opacity: 0, yPercent: 110, z: -80, rotateX: -9, duration: 1.1, stagger: .2, ease: "power4.out" }, "-=.3")
        .from(".hero-description", { opacity: 0, y: 20, duration: .8 }, "-=.4")
        .from(".hero-scroll", { opacity: 0, y: 15, duration: .7 }, "-=.3")
        .from(".hero-index, .hero-side-label, .hero-float-card, .hero-orbit-stamp", { opacity: 0, scale: .85, y: 18, duration: .7, stagger: .12 }, "-=.3");
      gsap.fromTo(".hero-orb", { x: -45, y: 28, scale: .92 }, {
        x: 45, y: -28, scale: 1.08, ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1 },
      });
      gsap.to(".hero-orbit-stamp", { rotate: 360, duration: 24, repeat: -1, ease: "none" });
      gsap.to(".hero-float-card", { y: -12, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, section);
    return () => ctx.revert();
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !orbRef.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    gsap.to(orbRef.current, { x: x * 70, y: y * 55, duration: .8, ease: "power3.out", overwrite: true });
  };

  const handlePointerLeave = () => {
    if (orbRef.current) gsap.to(orbRef.current, { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1,.55)" });
  };

  return (
    <section ref={sectionRef} className="hero-section" onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <div ref={orbRef} className="hero-orb" aria-hidden="true" />
      <div className="hero-orbit-stamp" aria-hidden="true"><span>IDEAS • DESIGN • IMPACT •</span><b>TD</b></div>
      <div className="hero-float-card" aria-hidden="true">
        <span className="hero-float-card-dot" />
        <span>MAKING IDEAS<br /><strong>IMPOSSIBLE TO IGNORE.</strong></span>
        <ArrowUpRight size={18} />
      </div>
      <div className="hero-content">
        <p className="hero-eyebrow"><span /> INDEPENDENT DESIGNER & VISUAL STORYTELLER</p>
        <h1 className="hero-title">
          <span className="hero-title-mask"><span className="hero-title-line">IDEAS INTO</span></span>
          <span className="hero-title-mask"><span className="hero-title-line"><span className="orange-text">VISUAL</span>{" "}IMPACT.</span></span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-description">I CREATE THOUGHTFUL VISUAL EXPERIENCES THAT GIVE BRANDS A DISTINCTIVE VOICE.</p>
          <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={18} /></a>
        </div>
      </div>
      <div className="hero-index"><span>01</span><span>—</span><span>THE CREATIVE EXPERIENCE</span></div>
      <div className="hero-side-label">THIMZY DEZIGNS © 2026</div>
      <span className="hero-edge-note" aria-hidden="true">SCROLL / DISCOVER / REPEAT</span>
    </section>
  );
}
