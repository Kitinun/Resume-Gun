// Must stay in sync with optimize-images.mjs, which writes these files.
export const GALLERY_WIDTHS = [480, 960, 1600];

const slug = (src) =>
  src
    .replace(/^\/image\//, "")
    .replace(/\.[a-z]+$/i, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase();

/** Path of a resized copy of a gallery photo, e.g. /image/opt/wedding-0z9a1945-960.webp */
export const optimized = (src, width) => `/image/opt/${slug(src)}-${width}.webp`;

export const srcSet = (src, widths = GALLERY_WIDTHS.slice(0, 2)) =>
  widths.map((w) => `${optimized(src, w)} ${w}w`).join(", ");

export { slug };
