export const UPDATE_COVER = "/images/home/journey/updates.webp";

type Cover = { image?: string; category?: string; layout?: string };

// Posts published before the update editor kept their old guide thumbnails.
// Honour deliberate cover choices made in the current editor.
export function guideCover({ image, category, layout }: Cover, fallback = UPDATE_COVER) {
  if (!layout && category?.trim().toLowerCase() === "cập nhật") return UPDATE_COVER;
  return image?.trim() || (layout ? UPDATE_COVER : fallback);
}
