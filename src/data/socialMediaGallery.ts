export type SocialMediaArtwork = { id: string; image: string; alt: string };
export type SocialMediaBrand = { name: string; artwork: SocialMediaArtwork[] };

const numberedArtwork = (brand: string, folder: string, prefix: string, extensions: string[]) =>
  extensions.map((extension, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      id: `${folder}-${number}`,
      image: `/images/social-media/${folder}/${prefix}-${number}.${extension}`,
      alt: `${brand} social media design ${index + 1}`,
    };
  });

export const socialMediaGallery: SocialMediaBrand[] = [
  {
    name: "ELVANNA SKINCARE MED & SPA",
    artwork: numberedArtwork("Elvanna Skincare Med & Spa", "elvanna", "elvanna", ["jpg", "jpg", "jpg", "png", "png", "png", "png", "png", "png", "png"]),
  },
  {
    name: "UG NATURAL SIPS N' BLEND",
    artwork: numberedArtwork("UG Natural Sips N' Blend", "ug-natural-sips", "ug", ["jpg", "png", "png", "png", "png", "png", "png", "png", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg"]),
  },
  {
    name: "GRANDEUR KITCHEN",
    artwork: numberedArtwork("Grandeur Kitchen", "grandeur-kitchen", "grandeur", Array(9).fill("png")),
  },
];

export const allSocialMediaArtwork = socialMediaGallery.flatMap((brand) =>
  brand.artwork.map((artwork) => ({ ...artwork, client: brand.name })),
);
