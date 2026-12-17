
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      timeline
        .from(".hero-eyebrow", {
          opacity: 0,
          y: 25,
          duration: 0.8,
        })
        .from(
          ".hero-title-line",
          {
            opacity: 0,
            yPercent: 110,
            z: -80,
            rotateX: -9,
            duration: 1.1,
            stagger: 0.2,
            ease: "power4.out",
          },
          "-=0.3"
        )
        .from(
          ".hero-description",
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.4"
        )
        .from(
          ".hero-scroll",
          {
            opacity: 0,
            y: 15,
            duration: 0.7,
          },
          "-=0.3"
        )
        .from(
          ".hero-index, .hero-side-label",
          {
            opacity: 0,
            duration: 0.7,
          },
          "-=0.3"
        );

      gsap.fromTo(".hero-orb", { x: -45, y: 28, scale: .92 }, {
        x: 45,
        y: -28,
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 1 },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hero-section">
      <div className="hero-orb" />

      <div className="hero-content">
        <p className="hero-eyebrow">
          <span />
          INDEPENDENT DESIGNER & VISUAL STORYTELLER
        </p>

        <h1 className="hero-title">
          <span className="hero-title-mask">
            <span className="hero-title-line">IDEAS INTO</span>
          </span>

          <span className="hero-title-mask">
            <span className="hero-title-line">
              <span className="orange-text">VISUAL</span>{" "}
              IMPACT.
            </span>
          </span>
        </h1>

        <div className="hero-bottom">
          <p className="hero-description">
            I CREATE THOUGHTFUL VISUAL EXPERIENCES
            THAT GIVE BRANDS A DISTINCTIVE VOICE.
          </p>

          <div className="hero-scroll">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={18} />
          </div>
        </div>
      </div>

      <div className="hero-index">
        <span>01</span>
        <span>—</span>
        <span>THE CREATIVE EXPERIENCE</span>
      </div>

      <div className="hero-side-label">
        THIMZY DEZIGNS © 2026
      </div>
    </section>
  );
}
