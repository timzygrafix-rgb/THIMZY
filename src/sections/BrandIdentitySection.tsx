import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { allBrandIdentityArtwork, brandIdentityGallery } from "../data/brandIdentityGallery";
import { revealGalleryItems } from "../animations/revealGalleryItems";

gsap.registerPlugin(ScrollTrigger);

export default function BrandIdentitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.timeline({ scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play none none reverse" } })
        .fromTo(".brand-identity-topline", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .5, ease: "power3.out" })
        .fromTo(".brand-identity-title", { autoAlpha: 0, y: 48, z: -45, rotateX: -8, transformPerspective: 1000, clipPath: "inset(0 0 100% 0)" }, { autoAlpha: 1, y: 0, z: 0, rotateX: 0, clipPath: "inset(0 0 0% 0)", duration: .75, ease: "power3.out" }, "-=.1")
        .fromTo(".brand-identity-intro", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .5, ease: "power3.out" }, "-=.25")
        .fromTo(".brand-identity-glow", { x: -80, autoAlpha: .3 }, { x: 80, autoAlpha: 1, duration: 1, ease: "sine.inOut" }, "-=.25");

      revealGalleryItems(section, ".brand-identity-artwork");
    }, section);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? null : (index + 1) % allBrandIdentityArtwork.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? null : (index - 1 + allBrandIdentityArtwork.length) % allBrandIdentityArtwork.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = ""; };
  }, [activeIndex]);

  return (
    <section className="brand-identity-section" id="brand-identity" ref={sectionRef}>
      <div className="brand-identity-glow" aria-hidden="true" />
      <div className="brand-identity-container">
        <div className="brand-identity-topline"><span>04 / THE PORTFOLIO</span><span>SELECTED BRAND IDENTITY WORK</span></div>
        <header className="brand-identity-heading">
          <span className="brand-identity-kicker">STRATEGY MADE VISIBLE</span>
          <h2 className="brand-identity-title">BRAND IDENTITY<br /><em>DESIGNS.</em></h2>
          <p className="brand-identity-intro">Distinct visual systems built to give each brand a presence of its own.</p>
        </header>
        {brandIdentityGallery.map((brand, brandIndex) => (
          <section className={`brand-identity-group brand-identity-group--${brandIndex + 1}`} key={brand.name} aria-label={`${brand.name} brand identity designs`}>
            <div className="brand-identity-group-heading"><span>0{brandIndex + 1}</span><h3>{brand.name}</h3><span>BRAND IDENTITY</span></div>
            <div className="brand-identity-grid">
              {brand.artwork.map((artwork) => {
                const index = allBrandIdentityArtwork.findIndex((item) => item.id === artwork.id);
                return <figure className="brand-identity-artwork" key={artwork.id}>
                  <button className="brand-identity-image-button" onClick={() => setActiveIndex(index)} aria-label={`View ${brand.name} design ${brand.artwork.indexOf(artwork) + 1}`}>
                    <img src={artwork.image} alt={artwork.alt} loading={index < 4 ? "eager" : "lazy"} />
                    <span className="brand-identity-view">VIEW DESIGN <b>↗</b></span>
                  </button>
                  <figcaption><span>{String(brand.artwork.indexOf(artwork) + 1).padStart(2, "0")}</span><span>{brand.name}</span></figcaption>
                </figure>;
              })}
            </div>
          </section>
        ))}
        <div className="brand-identity-endline"><span>THIMZY DEZIGNS</span><span>BRAND IDENTITY / 73 DESIGNS</span></div>
      </div>
      {activeIndex !== null && <div className="brand-identity-lightbox portfolio-lightbox" role="dialog" aria-modal="true" aria-label="Brand design preview" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
        <button className="brand-identity-lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Close preview">×</button>
        <button className="brand-identity-lightbox-nav brand-identity-lightbox-prev" onClick={() => setActiveIndex((activeIndex - 1 + allBrandIdentityArtwork.length) % allBrandIdentityArtwork.length)} aria-label="Previous design">‹</button>
        <figure className="portfolio-lightbox-preview" key={activeIndex}><img src={allBrandIdentityArtwork[activeIndex].image} alt={allBrandIdentityArtwork[activeIndex].alt} /><figcaption>{allBrandIdentityArtwork[activeIndex].client} <span>/ {allBrandIdentityArtwork[activeIndex].id.split("-").at(-1)}</span></figcaption></figure>
        <button className="brand-identity-lightbox-nav brand-identity-lightbox-next" onClick={() => setActiveIndex((activeIndex + 1) % allBrandIdentityArtwork.length)} aria-label="Next design">›</button>
      </div>}
    </section>
  );
}
