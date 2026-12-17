export type BrandIdentityArtwork = { id: string; image: string; alt: string };
export type BrandIdentityBrand = { name: string; artwork: BrandIdentityArtwork[] };

const numberedArtwork = (brand: string, folder: string, prefix: string, count: number, extension: string): BrandIdentityArtwork[] =>
  Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      id: `${folder}-${number}`,
      image: `/images/brand-identity/${folder}/${prefix}-${number}.${extension}`,
      alt: `${brand} brand identity design ${index + 1}`,
    };
  });

export const brandIdentityGallery: BrandIdentityBrand[] = [
  { name: "AMREX", artwork: numberedArtwork("AMREX", "amrex", "amrex", 33, "jpg") },
  { name: "VEYRA", artwork: numberedArtwork("VEYRA", "veyra", "veyra", 26, "png") },
  { name: "ENVISION TECH", artwork: numberedArtwork("Envision Tech", "envision-tech", "envision", 9, "jpg") },
];

export const allBrandIdentityArtwork = brandIdentityGallery.flatMap((brand) =>
  brand.artwork.map((artwork) => ({ ...artwork, client: brand.name })),
);
