export type BirthdayArtwork = { id: string; image: string; alt: string };

const extensions = [
  "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg",
  "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg", "png", "jpg", "jpg", "jpg", "jpg", "jpg", "jpg",
];

export const birthdayGallery: BirthdayArtwork[] = extensions.map((extension, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    id: `birthday-${number}`,
    image: `/images/birthday-designs/birthday-${number}.${extension}`,
    alt: `Birthday design ${index + 1}`,
  };
});
