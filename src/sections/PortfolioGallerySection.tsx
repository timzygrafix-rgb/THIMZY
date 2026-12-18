import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { socialMediaGallery } from "../data/socialMediaGallery";
import { brandIdentityGallery } from "../data/brandIdentityGallery";
import { birthdayGallery } from "../data/birthdayGallery";
import { brandFlyerGallery } from "../data/brandFlyerGallery";

gsap.registerPlugin(ScrollTrigger);

type GalleryCategory = "SOCIAL MEDIA" | "BRAND IDENTITY" | "BIRTHDAY DESIGNS" | "BRAND FLYERS";
type GalleryArtwork = { id: string; image: string; alt: string; client: string };

const categories: { label: GalleryCategory; count: number }[] = [
  { label: "SOCIAL MEDIA", count: socialMediaGallery.reduce((sum, group) => sum + group.artwork.length, 0) },
  { label: "BRAND IDENTITY", count: brandIdentityGallery.reduce((sum, group) => sum + group.artwork.length, 0) },
  { label: "BIRTHDAY DESIGNS", count: birthdayGallery.length },
  { label: "BRAND FLYERS", count: brandFlyerGallery.length },
];

const galleryData: Record<GalleryCategory, GalleryArtwork[]> = {
  "SOCIAL MEDIA": socialMediaGallery.flatMap((group) => group.artwork.map((item) => ({ ...item, client: group.name }))),
  "BRAND IDENTITY": brandIdentityGallery.flatMap((group) => group.artwork.map((item) => ({ ...item, client: group.name }))),
  "BIRTHDAY DESIGNS": birthdayGallery.map((item) => ({ ...item, client: "BIRTHDAY DESIGN" })),
  "BRAND FLYERS": brandFlyerGallery.map((item) => ({ ...item, client: "BRAND FLYER" })),
};

const categoryNames = categories.map((category) => category.label);

export default function PortfolioGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("SOCIAL MEDIA");
  const [activeClient, setActiveClient] = useState("ALL");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const clientOptions = useMemo(() => {
    if (activeCategory === "SOCIAL MEDIA") return ["ALL", ...socialMediaGallery.map((group) => group.name)];
    if (activeCategory === "BRAND IDENTITY") return ["ALL", ...brandIdentityGallery.map((group) => group.name)];
    return ["ALL"];
  }, [activeCategory]);

  const visibleArtwork = useMemo(() => {
    const items = galleryData[activeCategory];
    return activeClient === "ALL" ? items : items.filter((item) => item.client === activeClient);
  }, [activeCategory, activeClient]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const context = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.timeline({ scrollTrigger: { trigger: section, start: "top 78%", toggleActions: "play none none reverse" } })
        .fromTo(".portfolio-gallery-topline", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .55, ease: "power3.out" })
        .fromTo(".portfolio-gallery-title", { autoAlpha: 0, y: 55, z: -55, rotateX: -9, transformPerspective: 1100, clipPath: "inset(0 0 100% 0)" }, { autoAlpha: 1, y: 0, z: 0, rotateX: 0, clipPath: "inset(0 0 0% 0)", duration: .85, ease: "power3.out" }, "-=.12")
        .fromTo(".portfolio-gallery-intro", { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: .55, ease: "power3.out" }, "-=.3");
    }, section);
    return () => context.revert();
  }, []);

  useEffect(() => {
    setActiveClient("ALL");
    setActiveIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panel = document.querySelector(".portfolio-gallery-panel");
    if (!panel) return;
    const items = panel.querySelectorAll(".portfolio-gallery-artwork");
    gsap.fromTo(items,
      { autoAlpha: 0, y: 42, rotateX: -8, scale: .94, transformPerspective: 900 },
      { autoAlpha: 1, y: 0, rotateX: 0, scale: 1, duration: .62, stagger: .045, ease: "back.out(1.25)", clearProps: "transform" }
    );
    return () => gsap.killTweensOf(items);
  }, [activeCategory, activeClient]);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? null : (index + 1) % visibleArtwork.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? null : (index - 1 + visibleArtwork.length) % visibleArtwork.length);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, visibleArtwork.length]);

  return (
    <section className="portfolio-gallery-section" id="portfolio" ref={sectionRef}>
      <div className="portfolio-gallery-glow" aria-hidden="true" />
      <div className="portfolio-gallery-container">
        <div className="portfolio-gallery-topline"><span>05 / THE PORTFOLIO</span><span>SELECTED CREATIVE WORK</span></div>
        <header className="portfolio-gallery-heading">
          <span className="portfolio-gallery-kicker">A COLLECTION OF IDEAS, MADE VISIBLE</span>
          <h2 className="portfolio-gallery-title">THE<br /><em>PORTFOLIO.</em></h2>
          <p className="portfolio-gallery-intro">Explore selected work by category. Choose a collection, find a design, and open it for a closer look.</p>
        </header>

        <div className="portfolio-gallery-controls" aria-label="Portfolio categories">
          <div className="portfolio-category-tabs" role="tablist" aria-label="Design categories">
            {categories.map((category) => (
              <button
                key={category.label}
                className={`portfolio-category-tab ${activeCategory === category.label ? "is-active" : ""}`}
                role="tab"
                id={`tab-${category.label.toLowerCase().replaceAll(" ", "-")}`}
                aria-selected={activeCategory === category.label}
                aria-controls="portfolio-gallery-panel"
                onClick={() => setActiveCategory(category.label)}
              >
                <span>{category.label}</span><small>{String(category.count).padStart(2, "0")}</small>
              </button>
            ))}
          </div>
          {clientOptions.length > 1 && (
            <div className="portfolio-client-filters" aria-label="Filter by client">
              {clientOptions.map((client) => (
                <button key={client} className={activeClient === client ? "is-active" : ""} onClick={() => setActiveClient(client)} aria-pressed={activeClient === client}>{client}</button>
              ))}
            </div>
          )}
        </div>

        <div className="portfolio-gallery-panel" id="portfolio-gallery-panel" role="tabpanel" aria-labelledby={`tab-${activeCategory.toLowerCase().replaceAll(" ", "-")}`}>
          <div className="portfolio-gallery-panel-heading">
            <div><span>NOW EXPLORING</span><h3>{activeClient === "ALL" ? activeCategory : activeClient}</h3></div>
            <span className="portfolio-gallery-count">{String(visibleArtwork.length).padStart(2, "0")} DESIGNS</span>
          </div>
          <div className="portfolio-gallery-grid">
            {visibleArtwork.map((artwork, index) => (
              <figure className="portfolio-gallery-artwork" key={artwork.id}>
                <button className="portfolio-gallery-image-button" onClick={() => setActiveIndex(index)} aria-label={`Open ${artwork.alt}`}>
                  <img src={artwork.image} alt={artwork.alt} loading={index < 6 ? "eager" : "lazy"} />
                  <span className="portfolio-gallery-view">VIEW DESIGN <b>↗</b></span>
                </button>
                <figcaption><span>{String(index + 1).padStart(2, "0")}</span><span>{artwork.client}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="portfolio-gallery-endline"><span>THIMZY DEZIGNS</span><span>{categoryNames.length} COLLECTIONS / ONE CREATIVE MIND</span></div>
      </div>

      {activeIndex !== null && visibleArtwork[activeIndex] && (
        <div className="portfolio-gallery-lightbox" role="dialog" aria-modal="true" aria-label="Portfolio design preview" onMouseDown={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }}>
          <button className="portfolio-gallery-lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Close preview">×</button>
          <button className="portfolio-gallery-lightbox-nav portfolio-gallery-lightbox-prev" onClick={() => setActiveIndex((activeIndex - 1 + visibleArtwork.length) % visibleArtwork.length)} aria-label="Previous design">‹</button>
          <figure className="portfolio-gallery-lightbox-preview" key={activeIndex}>
            <img src={visibleArtwork[activeIndex].image} alt={visibleArtwork[activeIndex].alt} />
            <figcaption>{visibleArtwork[activeIndex].client}<span> / {String(activeIndex + 1).padStart(2, "0")} OF {String(visibleArtwork.length).padStart(2, "0")}</span></figcaption>
          </figure>
          <button className="portfolio-gallery-lightbox-nav portfolio-gallery-lightbox-next" onClick={() => setActiveIndex((activeIndex + 1) % visibleArtwork.length)} aria-label="Next design">›</button>
        </div>
      )}
    </section>
  );
}
