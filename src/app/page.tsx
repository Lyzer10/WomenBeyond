import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { SITE_CONTENT } from "@/data/content";
import { GALLERY, type GalleryItem } from "@/data/gallery";
import { LanguageProvider } from "@/components/LanguageProvider";
import { HomePage } from "@/components/HomePage";

// Date the site was built, in Tanzania. The browser then uses today's date.
const buildDate = new Date(Date.now() + 3 * 60 * 60 * 1000)
  .toISOString()
  .slice(0, 10);

/** New files in public/gallery come first, then the list in gallery.ts. */
async function galleryItems() {
  const listed = new Set(GALLERY.flatMap((item) => [item.src, item.poster]));
  const files = await readdir(join(process.cwd(), "public", "gallery"));
  const added: GalleryItem[] = files
    .filter((file) => /\.(jpe?g|png|webp|mp4|webm)$/i.test(file))
    .map((file) => ({ src: `gallery/${file}` }))
    .filter((item) => !listed.has(item.src));
  // The slideshow has two rows, so an odd photo takes the full height.
  if (added.length % 2) added[0].shape = "tall";
  return [...added, ...GALLERY];
}

export default async function Page() {
  return (
    <LanguageProvider initialContent={SITE_CONTENT}>
      <HomePage buildDate={buildDate} gallery={await galleryItems()} />
    </LanguageProvider>
  );
}
