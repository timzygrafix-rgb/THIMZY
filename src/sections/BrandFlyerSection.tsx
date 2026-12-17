import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { brandFlyerGallery } from "../data/brandFlyerGallery";
import { revealGalleryItems } from "../animations/revealGalleryItems";

gsap.registerPlugin(ScrollTrigger);

export default function BrandFlyerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.timeline({ scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play none none reverse" } })
        .fromTo(".brand-flyer-topline", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .5, ease: "power3.out" })
        .fromTo(".brand-flyer-title", { autoAlpha: 0, y: 48, z: -45, rotateX: -8, transformPerspective: 1000, clipPath: "inset(0 0 100% 0)" }, { autoAlpha: 1, y: 0, z: 0, rotateX: 0, clipPath: "inset(0 0 0% 0)", duration: .75, ease: "power3.out" }, "-=.1")
        .fromTo(".brand-flyer-intro", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .5, ease: "power3.out" }, "-=.25")
        .fromTo(".brand-flyer-glow", { x: -80, autoAlpha: .3 }, { x: 80, autoAlpha: 1, duration: 1, ease: "sine.inOut" }, "-=.25");

      revealGalleryItems(section, ".brand-flyer-artwork");
    }, section);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? null : (index + 1) % brandFlyerGallery.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? null : (index - 1 + brandFlyerGallery.length) % brandFlyerGallery.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = previousOverflow; };
  }, [activeIndex]);

  return (
    <section className="brand-flyer-section" id="brand-flyers" ref={sectionRef}>
      <div className="brand-flyer-glow" aria-hidden="true" />
      <div className="brand-flyer-container">
        <div className="brand-flyer-topline"><span>08 / THE PORTFOLIO</span><span>SELECTED BRAND FLYER WORK</span></div>
        <header className="brand-flyer-heading">
          <span className="brand-flyer-kicker">BUILT TO BE SEEN</span>
          <h2 className="brand-flyer-title">BRAND FLYER<br /><em>DESIGNS.</em></h2>
          <p className="brand-flyer-intro">A curated collection of brand flyers, presented in their original proportions.</p>
        </header>
        <div className="brand-flyer-grid">
          {brandFlyerGallery.map((artwork, index) => (
            <figure className="brand-flyer-artwork" key={artwork.id}>
              <button className="brand-flyer-image-button" onClick={() => setActiveIndex(index)} aria-label={`View brand flyer design ${index + 1}`}>
                <img src={artwork.image} alt={artwork.alt} loading={index < 6 ? "eager" : "lazy"} />
                <span className="brand-flyer-view">VIEW DESIGN <b>↗</b></span>
              </button>
              <figcaption><span>{String(index + 1).padStart(2, "0")}</span><span>BRAND FLYER</span></figcaption>
            </figure>
          ))}
        </div>
        <div className="brand-flyer-endline"><span>THIMZY DEZIGNS</span><span>53 DESIGNS / BRAND FLYERS</span></div>
      </div>
      {activeIndex !== null && <div className="brand-flyer-lightbox portfolio-lightbox" role="dialog" aria-modal="true" aria-label="Brand flyer preview" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
        <button className="brand-flyer-lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Close preview">×</button>
        <button className="brand-flyer-lightbox-nav brand-flyer-lightbox-prev" onClick={() => setActiveIndex((activeIndex - 1 + brandFlyerGallery.length) % brandFlyerGallery.length)} aria-label="Previous design">‹</button>
        <figure className="portfolio-lightbox-preview" key={activeIndex}><img src={brandFlyerGallery[activeIndex].image} alt={brandFlyerGallery[activeIndex].alt} /><figcaption>BRAND FLYER <span>/ {String(activeIndex + 1).padStart(2, "0")}</span></figcaption></figure>
        <button className="brand-flyer-lightbox-nav brand-flyer-lightbox-next" onClick={() => setActiveIndex((activeIndex + 1) % brandFlyerGallery.length)} aria-label="Next design">›</button>
      </div>}
    </section>
  );
}
