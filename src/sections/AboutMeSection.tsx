
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutMeSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 55%",
          scrub: 1,
        },
      });

      timeline
        .fromTo(
          ".about-portrait",
          {
            opacity: 0,
            y: 180,
            scale: 0.78,
            rotateX: -10,
            z: -70,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            z: 0,
            duration: 1.5,
            ease: "power3.out",
          }
        )
        .fromTo(
          ".about-heading",
          { opacity: 0, y: 60, rotateY: -5, transformPerspective: 900 },
          {
            opacity: 1,
            y: 0,
            rotateY: 0,
            duration: 0.8,
          }
        )
        .fromTo(
          ".about-biography",
          { opacity: 0, y: 45, rotateX: -3 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.9,
          }
        )
        .fromTo(
          ".about-tools",
          { opacity: 0, y: 35, rotateX: -4 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.8,
          }
        );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const tools = [
    "Figma",
    "Photoshop",
    "CapCut",
    "ChatGPT",
    "Pinterest",
    "CorelDRAW",
  ];

  return (
    <section
      ref={sectionRef}
      className="about-section"
      id="about"
    >
      <div className="about-orange-glow" />

      <div className="about-container">

        <div className="about-topline">
          <span>01 / THE DESIGNER</span>
          <span>GET TO KNOW ME</span>
        </div>

        <div className="about-portrait-stage">
          <div className="about-portrait-glow" />

          <img
            src="/about-me-portrait.png"
            alt="Olusegun Timilehin — Thimzy Dezigns"
            className="about-portrait"
          />

          <span className="about-portrait-label">
            THE CREATIVE BEHIND THE WORK
          </span>
        </div>

        <div className="about-text-area">

          <div className="about-heading">
            <span className="about-eyebrow">
              THE PERSON. THE PASSION. THE PROCESS.
            </span>

            <h2>
              ABOUT <span>ME.</span>
            </h2>

            <h3>OLUSEGUN TIMILEHIN</h3>
            <span className="about-profession">
              GRAPHIC DESIGNER & CREATIVE THINKER
            </span>
          </div>

          <div className="about-biography">
            <p>
              I'm Olusegun Timilehin, professionally known as
              <strong> Thimzy Dezign</strong>, a graphic designer
              passionate about creating visually engaging designs
              that communicate brand value, build trust, and connect
              with audiences.
            </p>

            <p>
              My creative focus spans brand identity, social media
              design, marketing communication, and visual storytelling.
              I believe great design goes beyond aesthetics; it
              communicates ideas and creates lasting impressions.
            </p>
          </div>

          <div className="about-tools">
            <span className="about-eyebrow">
              MY CREATIVE TOOLKIT
            </span>

            <div className="about-tool-list">
              {tools.map((tool) => (
                <span key={tool} className="about-tool">
                  {tool}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
