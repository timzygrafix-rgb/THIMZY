import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { allSocialMediaArtwork, socialMediaGallery } from "../data/socialMediaGallery";
import { revealGalleryItems } from "../animations/revealGalleryItems";

gsap.registerPlugin(ScrollTrigger);

export default function SocialMediaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const availableArtwork = allSocialMediaArtwork;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.timeline({ scrollTrigger: { trigger: section, start: "top 75%", toggleActions: "play none none reverse" } })
        .fromTo(".social-topline", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .5, ease: "power3.out" })
        .fromTo(".social-title", { autoAlpha: 0, y: 48, z: -45, rotateX: -8, transformPerspective: 1000, clipPath: "inset(0 0 100% 0)" }, { autoAlpha: 1, y: 0, z: 0, rotateX: 0, clipPath: "inset(0 0 0% 0)", duration: .75, ease: "power3.out" }, "-=.1")
        .fromTo(".social-intro", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .5, ease: "power3.out" }, "-=.25")
        .fromTo(".social-glow", { x: -80, autoAlpha: .3 }, { x: 80, autoAlpha: 1, duration: 1, ease: "sine.inOut" }, "-=.25");

      revealGalleryItems(section, ".social-artwork");
    }, section);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? null : (index + 1) % availableArtwork.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? null : (index - 1 + availableArtwork.length) % availableArtwork.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = ""; };
  }, [activeIndex, availableArtwork.length]);

  return (
    <section className="social-section" id="social-media" ref={sectionRef}>
      <div className="social-glow" aria-hidden="true" />
      <div className="social-container">
        <div className="social-topline"><span>03 / THE PORTFOLIO</span><span>SELECTED SOCIAL MEDIA WORK</span></div>
        <header className="social-heading">
          <span className="social-kicker">IDEAS MADE TO CONNECT</span>
          <h2 className="social-title">SOCIAL MEDIA<br /><em>DESIGNS.</em></h2>
          <p className="social-intro">A curated space for social media design work.</p>
        </header>
        {socialMediaGallery.map((brand) => (
          <section className="social-brand-group" key={brand.name} aria-label={brand.name}>
            <h3 className="social-brand-title">{brand.name}</h3>
            <div className="social-brand-grid">
              {brand.artwork.map((artwork) => {
                const index = availableArtwork.findIndex((item) => item.id === artwork.id);
                return <figure className="social-artwork" key={artwork.id}>
                  <button className="social-image-button" onClick={() => setActiveIndex(index)} aria-label={`View ${brand.name} design ${index + 1}`}>
                    <img src={artwork.image} alt={artwork.alt} loading={index < 4 ? "eager" : "lazy"} />
                    <span className="social-view">VIEW DESIGN <b>↗</b></span>
                  </button>
                  <figcaption><span>{String(brand.artwork.indexOf(artwork) + 1).padStart(2, "0")}</span><span>VIEW DESIGN</span></figcaption>
                </figure>;
              })}
            </div>
          </section>
        ))}
        <div className="social-endline"><span>THIMZY DEZIGNS</span><span>SOCIAL MEDIA DESIGNS</span></div>
      </div>
      {activeIndex !== null && availableArtwork[activeIndex] && <div className="social-lightbox portfolio-lightbox" role="dialog" aria-modal="true" aria-label="Design preview" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
        <button className="social-lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Close preview">×</button>
        {availableArtwork.length > 1 && <button className="social-lightbox-nav social-lightbox-prev" onClick={() => setActiveIndex((activeIndex - 1 + availableArtwork.length) % availableArtwork.length)} aria-label="Previous design">‹</button>}
        <figure className="portfolio-lightbox-preview" key={activeIndex}><img src={availableArtwork[activeIndex].image} alt={availableArtwork[activeIndex].alt} /><figcaption>{availableArtwork[activeIndex].client}</figcaption></figure>
        {availableArtwork.length > 1 && <button className="social-lightbox-nav social-lightbox-next" onClick={() => setActiveIndex((activeIndex + 1) % availableArtwork.length)} aria-label="Next design">›</button>}
      </div>}
    </section>
  );
}
