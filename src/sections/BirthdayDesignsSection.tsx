import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { birthdayGallery } from "../data/birthdayGallery";
import { revealGalleryItems } from "../animations/revealGalleryItems";

gsap.registerPlugin(ScrollTrigger);

export default function BirthdayDesignsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.timeline({ scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play none none reverse" } })
        .fromTo(".birthday-topline", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .5, ease: "power3.out" })
        .fromTo(".birthday-title", { autoAlpha: 0, y: 48, z: -45, rotateX: -8, transformPerspective: 1000, clipPath: "inset(0 0 100% 0)" }, { autoAlpha: 1, y: 0, z: 0, rotateX: 0, clipPath: "inset(0 0 0% 0)", duration: .75, ease: "power3.out" }, "-=.1")
        .fromTo(".birthday-intro", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .5, ease: "power3.out" }, "-=.25")
        .fromTo(".birthday-glow", { x: -80, autoAlpha: .3 }, { x: 80, autoAlpha: 1, duration: 1, ease: "sine.inOut" }, "-=.25");

      revealGalleryItems(section, ".birthday-artwork");
    }, section);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? null : (index + 1) % birthdayGallery.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? null : (index - 1 + birthdayGallery.length) % birthdayGallery.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previousOverflow; };
  }, [activeIndex]);

  return (
    <section className="birthday-section" id="birthday-designs" ref={sectionRef}>
      <div className="birthday-glow" aria-hidden="true" />
      <div className="birthday-container">
        <div className="birthday-topline"><span>07 / THE PORTFOLIO</span><span>CELEBRATIONS IN DESIGN</span></div>
        <header className="birthday-heading">
          <span className="birthday-kicker">MADE FOR THE MOMENT</span>
          <h2 className="birthday-title">BIRTHDAY<br /><em>DESIGNS.</em></h2>
          <p className="birthday-intro">A collection of birthday designs, each created to make a celebration feel memorable.</p>
        </header>
        <div className="birthday-grid">
          {birthdayGallery.map((artwork, index) => (
            <figure className="birthday-artwork" key={artwork.id}>
              <button className="birthday-image-button" onClick={() => setActiveIndex(index)} aria-label={`View birthday design ${index + 1}`}>
                <img src={artwork.image} alt={artwork.alt} loading={index < 4 ? "eager" : "lazy"} />
                <span className="birthday-view">VIEW DESIGN <b>↗</b></span>
              </button>
              <figcaption><span>{String(index + 1).padStart(2, "0")}</span><span>BIRTHDAY DESIGN</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="birthday-endline"><span>THIMZY DEZIGNS</span><span>28 DESIGNS / CELEBRATIONS</span></div>
      </div>
      {activeIndex !== null && <div className="birthday-lightbox portfolio-lightbox" role="dialog" aria-modal="true" aria-label="Birthday design preview" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
        <button className="birthday-lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Close preview">×</button>
        <button className="birthday-lightbox-nav birthday-lightbox-prev" onClick={() => setActiveIndex((activeIndex - 1 + birthdayGallery.length) % birthdayGallery.length)} aria-label="Previous design">‹</button>
        <figure className="portfolio-lightbox-preview" key={activeIndex}><img src={birthdayGallery[activeIndex].image} alt={birthdayGallery[activeIndex].alt} /><figcaption>BIRTHDAY DESIGN <span>/ {String(activeIndex + 1).padStart(2, "0")}</span></figcaption></figure>
        <button className="birthday-lightbox-nav birthday-lightbox-next" onClick={() => setActiveIndex((activeIndex + 1) % birthdayGallery.length)} aria-label="Next design">›</button>
      </div>}
    </section>
  );
}
