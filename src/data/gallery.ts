/* ------------------------------------------------------------------
   GALLERY / PICHA NA VIDEO

   To add photos or videos, copy the files into the folder public/gallery.
   They appear first in the slideshow the next time the website is published.
   Nothing else is needed.

   To give a file a caption, a shape or a fixed place, add it to the list
   below:
   - src:     the file, starting with "gallery/"
   - shape:   "big", "wide" or "tall" (leave out for a small one). The
              slideshow has two rows: "big" and "tall" fill both, so keep
              small ones in pairs and wide ones in pairs
   - poster:  for videos, the picture shown before the video plays
   - focus:   which part of the photo to keep in view, for example "50% 20%"

   Photos: jpg, jpeg, png or webp. Videos: mp4, short and under 20 MB.
------------------------------------------------------------------- */

export interface GalleryItem {
  src: string;
  shape?: "big" | "wide" | "tall";
  poster?: string;
  focus?: string;
  caption?: { en: string; sw: string };
}

export const isVideo = (src: string) => /\.(mp4|webm)$/i.test(src);

export const GALLERY: GalleryItem[] = [
  {
    src: "gallery/womens-gala-2026.webp",
    shape: "big",
    focus: "50% 60%",
    caption: {
      en: "Women’s Gala 2026, KKKT Dodoma Diocese",
      sw: "Women’s Gala 2026, KKKT Dayosisi ya Dodoma",
    },
  },
  {
    src: "gallery/gala-friends.mp4",
    poster: "gallery/gala-friends-poster.webp",
    focus: "40% 50%",
    caption: {
      en: "Laughter with a friend at the Women’s Gala",
      sw: "Kicheko na rafiki kwenye Women’s Gala",
    },
  },
  {
    src: "gallery/two-friends.webp",
    focus: "45% 50%",
    caption: { en: "Side by side", sw: "Bega kwa bega" },
  },
  {
    src: "gallery/alice-pink-hat.webp",
    shape: "tall",
    focus: "50% 20%",
    caption: {
      en: "Alice Florence Mazoko, Founder & CEO",
      sw: "Alice Florence Mazoko, Mwanzilishi na Mkurugenzi Mtendaji",
    },
  },
  {
    src: "gallery/gala-dancing.mp4",
    poster: "gallery/gala-dancing-poster.webp",
    shape: "wide",
    focus: "50% 70%",
    caption: {
      en: "Dancing together at the Women’s Gala",
      sw: "Tukicheza pamoja kwenye Women’s Gala",
    },
  },
  {
    src: "assets/rest-and-reflection.webp",
    shape: "wide",
    focus: "50% 45%",
    caption: { en: "A day of rest outdoors", sw: "Siku ya mapumziko nje" },
  },
  {
    src: "assets/walking-together.webp",
    shape: "tall",
    focus: "50% 45%",
    caption: { en: "Walking together", sw: "Tukitembea pamoja" },
  },
  {
    src: "assets/moments-of-joy.webp",
    focus: "40% 50%",
    caption: { en: "Moments of joy", sw: "Nyakati za furaha" },
  },
  {
    src: "gallery/gala-together.mp4",
    poster: "gallery/gala-together-poster.webp",
    caption: {
      en: "Singing and celebrating at the Women’s Gala",
      sw: "Tukiimba na kusherehekea kwenye Women’s Gala",
    },
  },
];
