"use client";

import { useEffect, useRef, useState } from "react";
import { FEATURES } from "@/data/features";
import { isVideo, type GalleryItem } from "@/data/gallery";
import { useLanguage } from "./LanguageProvider";

/** Slideshow speed in pixels per second, and while the mouse is over it. */
const SPEED = 45;
const HOVER_SPEED = 15;

/** The set is repeated so that the slideshow never runs out. */
const COPIES = [0, 1, 2];

/** The slideshow waits this long after a visitor moves it. */
const WAIT = 3000;

/** File names from a phone often contain spaces and brackets. */
const fileUrl = (src: string) =>
  `./${src.split("/").map(encodeURIComponent).join("/")}`;

/** Moving slideshow of photos and videos. Each one opens large. */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const { language } = useLanguage();
  const labels = FEATURES[language].gallery;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const waitUntil = useRef(0);
  const [open, setOpen] = useState<number | null>(null);

  const nameOf = (item: GalleryItem) =>
    item.caption?.[language] ?? (isVideo(item.src) ? labels.video : labels.photo);
  const move = (step: number) =>
    setOpen((current) =>
      current === null ? null : (current + step + items.length) % items.length
    );

  const current = open === null ? null : items[open];

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const hasMouse = matchMedia("(hover: hover)").matches;
    let frame = 0;
    let last = 0;
    let position = strip.scrollLeft;

    const step = (now: number) => {
      const seconds = Math.min(now - last, 50) / 1000;
      last = now;
      const still =
        now < waitUntil.current ||
        dialogRef.current?.open ||
        strip.querySelector(":focus-visible");
      if (still) {
        position = strip.scrollLeft;
      } else {
        const slow = hasMouse && strip.matches(":hover");
        position += seconds * (slow ? HOVER_SPEED : SPEED);
        // Every set is the same, so going back one set is not noticeable.
        const oneSet = strip.scrollWidth / COPIES.length;
        if (position >= oneSet) position -= oneSet;
        strip.scrollLeft = position;
      }
      frame = requestAnimationFrame(step);
    };

    // Only runs while the slideshow is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(strip);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const wait = () => {
    waitUntil.current = performance.now() + WAIT;
  };

  const slide = (direction: number) => {
    const strip = stripRef.current;
    if (!strip) return;
    wait();
    const oneSet = strip.scrollWidth / COPIES.length;
    const distance = Math.min(strip.clientWidth * 0.7, 700);
    if (direction < 0 && strip.scrollLeft < distance) strip.scrollLeft += oneSet;
    if (direction > 0 && strip.scrollLeft >= oneSet) strip.scrollLeft -= oneSet;
    strip.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <>
      <div className="container-wide gallery-head">
        <div>
          <h2 className="section-heading">{labels.title}</h2>
          <p className="body-text">{labels.lead}</p>
        </div>
        <div className="gallery-arrows">
          <button type="button" aria-label={labels.previous} onClick={() => slide(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14.500 6l-6 6 6 6" />
            </svg>
          </button>
          <button type="button" aria-label={labels.next} onClick={() => slide(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9.500 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={stripRef}
        className="gallery-strip"
        onPointerDown={wait}
        onTouchMove={wait}
        onTouchEnd={wait}
        onWheel={(event) => {
          if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) wait();
        }}
      >
        {COPIES.map((copy) => (
          <ul key={copy} aria-hidden={copy > 0}>
            {items.map((item, index) => {
              const video = isVideo(item.src);
              const picture = video ? item.poster : item.src;
              return (
                <li key={item.src} className={item.shape && `is-${item.shape}`}>
                  <button
                    type="button"
                    tabIndex={copy ? -1 : undefined}
                    aria-haspopup="dialog"
                    aria-label={`${video ? labels.play : labels.open}: ${nameOf(item)}`}
                    onClick={() => {
                      setOpen(index);
                      dialogRef.current?.showModal();
                    }}
                  >
                    {picture ? (
                      <img
                        src={fileUrl(picture)}
                        alt=""
                        style={{ objectPosition: item.focus }}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    ) : (
                      <video
                        src={`${fileUrl(item.src)}#t=0.5`}
                        preload="metadata"
                        muted
                        playsInline
                      />
                    )}
                    {video && (
                      <svg viewBox="0 0 48 48" aria-hidden="true">
                        <circle cx="24" cy="24" r="24" />
                        <path d="M19 15.500v17l14-8.500Z" />
                      </svg>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="gallery-viewer"
        aria-label={labels.title}
        onClose={() => setOpen(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          // A playing video uses the arrow keys itself.
          if (event.target instanceof HTMLVideoElement) return;
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        {current && open !== null && (
          <figure>
            {isVideo(current.src) ? (
              <video
                key={current.src}
                src={fileUrl(current.src)}
                poster={current.poster && fileUrl(current.poster)}
                aria-label={nameOf(current)}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <img key={current.src} src={fileUrl(current.src)} alt={nameOf(current)} />
            )}
            <figcaption aria-live="polite">
              <span>{current.caption?.[language]}</span>
              <small>
                {open + 1} / {items.length}
              </small>
            </figcaption>
          </figure>
        )}
        <button
          type="button"
          className="viewer-close"
          aria-label={FEATURES[language].form.close}
          onClick={() => dialogRef.current?.close()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <button
          type="button"
          className="viewer-previous"
          aria-label={labels.previous}
          onClick={() => move(-1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.500 6l-6 6 6 6" />
          </svg>
        </button>
        <button
          type="button"
          className="viewer-next"
          aria-label={labels.next}
          onClick={() => move(1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9.500 6l6 6-6 6" />
          </svg>
        </button>
      </dialog>
    </>
  );
}
