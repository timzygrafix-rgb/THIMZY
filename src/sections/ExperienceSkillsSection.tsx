import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experience = [
  { company: "AMIEXCEL", period: "APRIL 2022 – TILL DATE", position: "Graphic Designer" },
  { company: "UG NATURAL SIP AND BLEND", period: "OCTOBER 2025 – OCTOBER 2026", position: "Graphic Designer / Social Media Manager" },
  { company: "ENVISION TECH", period: "JANUARY 2026 – TILL DATE", position: "Graphic Designer" },
  { company: "ELVANNA SKINCARE MED & SPA", period: "OCTOBER 2025 – TILL DATE", position: "Graphic Designer" },
];

const skills = ["Team Work", "Good at AI work", "Good Listener", "Creative", "Thinking Skill"];
const languages = ["Yoruba", "English Language"];

export default function ExperienceSkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) return;

      const intro = section.querySelector(".experience-topline");
      const title = section.querySelector(".experience-heading h2");
      const subtitle = section.querySelector(".experience-eyebrow");
      const cards = gsap.utils.toArray<HTMLElement>(".experience-card", section);
      const skillsHeading = section.querySelector(".experience-panel--skills h3");
      const skillItems = gsap.utils.toArray<HTMLElement>(".experience-skill", section);
      const languagesHeading = section.querySelector(".experience-panel--languages h3");
      const languageItems = gsap.utils.toArray<HTMLElement>(".experience-language", section);

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: { trigger: section, start: "top 72%", toggleActions: "play none none reverse" },
      });

      timeline
        .fromTo(intro, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.55 })
        .fromTo(title, { autoAlpha: 0, y: 55, rotateX: -8, transformPerspective: 900, clipPath: "inset(0 0 100% 0)" }, { autoAlpha: 1, y: 0, rotateX: 0, clipPath: "inset(0 0 0% 0)", duration: 0.85 }, "-=0.12")
        .fromTo(subtitle, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.28")
        .fromTo(".experience-glow", { x: -90, autoAlpha: 0.35 }, { x: 90, autoAlpha: 1, duration: 1.1, ease: "sine.inOut" }, "-=0.5")
        .fromTo(cards, { autoAlpha: 0, y: 28, rotateY: 4, z: -35, scale: 0.985, transformPerspective: 1100 }, { autoAlpha: 1, y: 0, rotateY: 0, z: 0, scale: 1, duration: 0.6, stagger: 0.25 }, "-=0.2")
        .fromTo(skillsHeading, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, "+=0.12")
        .fromTo(skillItems, { autoAlpha: 0, y: 14, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, stagger: 0.12 }, "-=0.08")
        .fromTo(languagesHeading, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4 }, "+=0.12")
        .fromTo(languageItems, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.42, stagger: 0.2 }, "-=0.08");
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="experience-section" id="experience" ref={sectionRef}>
      <div className="experience-glow" aria-hidden="true" />
      <div className="experience-container">
        <div className="experience-topline experience-reveal">
          <span>02 / THE PRACTICE</span>
          <span>EXPERIENCE, SKILLS &amp; LANGUAGES</span>
        </div>
        <header className="experience-heading experience-reveal">
          <span className="experience-eyebrow">A RECORD OF CREATIVE WORK</span>
          <h2>BUILT THROUGH<br /><span>CREATIVE WORK.</span></h2>
        </header>
        <div className="experience-layout">
          <div className="experience-list" aria-label="Experience">
            {experience.map((item, index) => (
              <article className="experience-card experience-reveal" key={item.company}>
                <span className="experience-number">0{index + 1}</span>
                <div className="experience-details">
                  <h3>{item.company}</h3>
                  <p>{item.position}</p>
                </div>
                <span className="experience-period">{item.period}</span>
              </article>
            ))}
          </div>
          <aside className="experience-aside">
            <div className="experience-panel experience-panel--skills">
              <h3>SKILLS</h3>
              <ul>{skills.map((skill) => <li className="experience-skill" key={skill}>{skill}</li>)}</ul>
            </div>
            <div className="experience-panel experience-panel--languages">
              <h3>LANGUAGES</h3>
              <ul>{languages.map((language) => <li className="experience-language" key={language}>{language}</li>)}</ul>
            </div>
          </aside>
        </div>
        <div className="experience-footer experience-reveal"><span>THIMZY DEZIGNS</span><span>DESIGN / THINK / CREATE</span></div>
      </div>
    </section>
  );
}
