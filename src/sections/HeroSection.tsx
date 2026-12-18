import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Asterisk, Plus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-eyebrow", { opacity: 0, y: 25, duration: .7 })
        .from(".hero-title-line", { opacity: 0, yPercent: 120, z: -100, rotateX: -14, duration: 1.05, stagger: .18, ease: "power4.out" }, "-=.25")
        .from(".hero-description, .hero-actions", { opacity: 0, y: 24, duration: .65, stagger: .12 }, "-=.35")
        .from(".hero-play-object", { opacity: 0, scale: .3, rotate: -35, duration: .8, stagger: .13, ease: "back.out(1.8)" }, "-=.3")
        .from(".hero-index, .hero-side-label", { opacity: 0, y: 15, duration: .5, stagger: .1 }, "-=.25");

      gsap.to(".hero-play-ring", { rotate: 360, duration: 16, repeat: -1, ease: "none" });
      gsap.to(".hero-play-cross", { rotate: -180, duration: 11, repeat: -1, ease: "none" });
      gsap.to(".hero-play-pill", { y: -18, rotate: 5, duration: 2.3, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".hero-play-star", { y: 15, rotate: 25, duration: 1.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".hero-progress-fill", {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: document.documentElement, start: "top top", end: "max", scrub: .25 },
      });
      gsap.fromTo(".hero-orb", { x: -50, y: 35, scale: .88 }, {
        x: 55, y: -30, scale: 1.12, ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1 },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  const moveVisual = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !visualRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    gsap.to(visualRef.current, { rotateY: x * 12, rotateX: -y * 10, duration: .45, ease: "power3.out", transformPerspective: 900, overwrite: true });
    gsap.to(".hero-orb", { x: x * 95, y: y * 75, duration: .8, ease: "power3.out", overwrite: true });
  };

  const resetVisual = () => {
    if (visualRef.current) gsap.to(visualRef.current, { rotateX: 0, rotateY: 0, duration: .8, ease: "elastic.out(1,.55)" });
    gsap.to(".hero-orb", { x: 0, y: 0, duration: 1, ease: "elastic.out(1,.55)" });
  };

  return (
    <section ref={sectionRef} className="hero-section hero-playful" onPointerMove={moveVisual} onPointerLeave={resetVisual}>
      <div className="hero-progress" aria-hidden="true"><span className="hero-progress-fill" /></div>
      <div className="hero-orb" aria-hidden="true" />
      <div className="hero-play-scene" ref={visualRef} aria-hidden="true">
        <div className="hero-play-object hero-play-ring"><span>THIMZY • DEZIGNS • CREATIVE •</span><b>TD</b></div>
        <div className="hero-play-object hero-play-cross"><Plus size={58} strokeWidth={1.1} /></div>
        <div className="hero-play-object hero-play-star"><Asterisk size={68} strokeWidth={1.2} /></div>
        <div className="hero-play-object hero-play-pill">GOOD<br />DESIGN<br /><strong>FEELS.</strong></div>
        <div className="hero-play-object hero-play-note">NOT JUST<br /><b>PRETTY.</b></div>
      </div>
      <div className="hero-content">
        <p className="hero-eyebrow"><span /> INDEPENDENT DESIGNER & VISUAL STORYTELLER</p>
        <h1 className="hero-title">
          <span className="hero-title-mask"><span className="hero-title-line">IDEAS INTO</span></span>
          <span className="hero-title-mask"><span className="hero-title-line"><span className="orange-text">VISUAL</span>{" "}IMPACT.</span></span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-description">I CREATE THOUGHTFUL VISUAL EXPERIENCES THAT GIVE BRANDS A DISTINCTIVE VOICE.</p>
          <div className="hero-actions">
            <a className="hero-primary-action" href="#portfolio">EXPLORE MY WORK <ArrowUpRight size={17} /></a>
            <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={18} /></a>
          </div>
        </div>
      </div>
      <div className="hero-index"><span>01</span><span>—</span><span>THE CREATIVE EXPERIENCE</span></div>
      <div className="hero-side-label">THIMZY DEZIGNS © 2026</div>
    </section>
  );
}
