import { createImageUrlBuilder } from "@sanity/image-url";

// Kept separate from ./client so client components that only need image URLs
// don't pull the full Sanity client (and rxjs) into the browser bundle.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "e558x893";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlFor(source: any, width?: number) {
  if (!source) return "";
  let imgBuilder = builder.image(source).auto("format").quality(85).fit("max");
  if (width) {
    imgBuilder = imgBuilder.width(width);
  }
  return imgBuilder.url();
}
