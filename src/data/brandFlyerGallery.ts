export type BrandFlyerArtwork = { id: string; image: string; alt: string };

const extensions = [
  "jpg", "jpg", "jpg", "jpg", "png", "jpg", "png", "png", "jpg", "jpg", "jpg", "jpg", "png", "jpg", "jpg", "jpg", "png", "jpg",
  "jpg", "jpg", "jpg", "png", "jpg", "jpg", "jpg", "jpg", "png", "png", "png", "jpg", "jpg", "jpg", "jpg", "jpg", "png", "jpg",
  "jpg", "jpg", "png", "png", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "png", "jpg", "jpg", "jpg", "png",
];

export const brandFlyerGallery: BrandFlyerArtwork[] = extensions.map((extension, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    id: `brand-flyer-${number}`,
    image: `/images/brand-flyers/brand-flyer-${number}.${extension}`,
    alt: `Brand flyer design ${index + 1}`,
  };
});
