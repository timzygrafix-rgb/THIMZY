import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Reveal gallery cards in small scroll-triggered groups with a shared motion language. */
export function revealGalleryItems(section: HTMLElement, selector: string, batchSize = 6) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const mobile = window.matchMedia("(max-width: 650px)").matches;

  const cards = gsap.utils.toArray<HTMLElement>(selector, section);
  cards.forEach((card, index) => { card.dataset.galleryIndex = String(index); });

  for (let start = 0; start < cards.length; start += batchSize) {
    const batch = cards.slice(start, start + batchSize);
    const images = batch.map((card) => card.querySelector<HTMLElement>("img")).filter((image): image is HTMLElement => image !== null);

    batch.forEach((card) => {
      const image = card.querySelector<HTMLElement>("img");
      const index = Number(card.dataset.galleryIndex);
      if (!image) return;

      if (!mobile && index % 11 === 5) {
        gsap.set(card, { perspective: 1200 });
        image.dataset.galleryEffect = "depth";
      } else if (index % 2 === 0) {
        image.dataset.galleryEffect = "mask-left";
      } else {
        image.dataset.galleryEffect = "mask-right";
      }
    });

    const timeline = gsap.timeline({
      scrollTrigger: { trigger: batch[0], start: "top 88%", once: true },
    });
    timeline.fromTo(batch,
      { autoAlpha: 0, y: 32 },
      { autoAlpha: 1, y: 0, duration: .65, stagger: .11, ease: "power3.out" },
    );

    images.forEach((image, index) => {
      const effect = image.dataset.galleryEffect;
      const startAt = index * .11;
      if (effect === "depth") {
        timeline.fromTo(image,
          { filter: mobile ? "blur(0px)" : "blur(5px)", rotateY: index % 22 === 5 ? -8 : 8, z: -65, scale: .97 },
          { filter: "blur(0px)", rotateY: 0, z: 0, scale: 1, duration: .72, ease: "power3.out", onComplete: () => gsap.set(image, { clearProps: "filter,transform" }) },
          startAt,
        );
      } else {
        const clipPath = effect === "mask-left" ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";
        timeline.fromTo(image,
          { filter: mobile ? "blur(0px)" : "blur(4px)", clipPath, rotateY: mobile ? 0 : (effect === "mask-left" ? -2.5 : 2.5), z: mobile ? 0 : -35, scale: .985 },
          { filter: "blur(0px)", clipPath: "inset(0 0 0 0)", rotateY: 0, z: 0, scale: 1, duration: .78, ease: "power3.out", onComplete: () => gsap.set(image, { clearProps: "filter,clipPath,transform" }) },
          startAt,
        );
      }
    });
  }
}
