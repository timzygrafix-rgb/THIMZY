import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ProjectEnquiryForm from "../components/ProjectEnquiryForm";

gsap.registerPlugin(ScrollTrigger);

export default function WorkTogetherSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: section, start: "top 72%", toggleActions: "play none none reverse" },
      });
      timeline
        .fromTo(".work-together-index", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .45, ease: "power3.out" })
        .fromTo(".work-together-word", { autoAlpha: 0, yPercent: 80, z: -70, rotateX: -18, rotateY: 5 }, { autoAlpha: 1, yPercent: 0, z: 0, rotateX: 0, rotateY: 0, duration: .72, stagger: .075, ease: "power3.out" }, "-=.08")
        .fromTo(".work-together-copy", { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: .55, ease: "power3.out" }, "-=.18")
        .fromTo(".work-together-cta", { autoAlpha: 0, y: 24, z: -45, rotateX: -8, scale: .94 }, { autoAlpha: 1, y: 0, z: 0, rotateX: 0, scale: 1, duration: .58, ease: "power3.out" }, "-=.12")
        .fromTo(".work-together-glow", { x: -65, y: 15, autoAlpha: .4 }, { x: 65, y: -15, autoAlpha: 1, duration: 1.4, ease: "sine.inOut" }, "-=.65");
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="work-together-section" id="work-together" ref={sectionRef}>
        <div className="work-together-glow" aria-hidden="true" />
        <div className="work-together-inner">
          <div className="work-together-index"><span>09 / THE NEXT CHAPTER</span><span>THIMZY DEZIGNS</span></div>
          <div className="work-together-content">
            <p className="work-together-kicker">HAVE SOMETHING IN MIND?</p>
            <h2 className="work-together-heading" aria-label="LET'S CREATE SOMETHING THAT MAKES AN IMPACT.">
              <span className="work-together-line">{["LET'S", "CREATE", "SOMETHING"].map((word) => <span className="work-together-word" key={word}>{word}</span>)}</span>
              <span className="work-together-line">{["THAT", "MAKES", "AN", "IMPACT."].map((word) => <span className={`work-together-word${word === "IMPACT." ? " work-together-accent" : ""}`} key={word}>{word}</span>)}</span>
            </h2>
            <p className="work-together-copy">Have a brand to build, a story to tell, or an idea that deserves to stand out? Let's turn your vision into something remarkable.</p>
            <button className="work-together-cta" type="button" onClick={() => setEnquiryOpen(true)}>
              <span>START A PROJECT</span><span className="work-together-arrow" aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="work-together-foot"><span>MAKE IT MATTER</span><span>CREATIVE PARTNERSHIPS / 2026</span></div>
        </div>
      </section>
      {enquiryOpen && <ProjectEnquiryForm onClose={() => setEnquiryOpen(false)} />}
    </>
  );
}
