"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "./LanguageProvider";

const LABELS = {
  en: { pause: "Pause background video", play: "Play background video" },
  sw: { pause: "Simamisha video ya mandharinyuma", play: "Cheza video ya mandharinyuma" },
};

/** Silent, looping hero video. The hero photo stays visible until it plays. */
export function HeroVideo() {
  const { language } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // If the browser blocks autoplay, the photo and play button remain.
    video.play().catch(() => {});
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <>
      <video
        ref={videoRef}
        className={`hero-video${started ? " is-visible" : ""}`}
        src="./assets/hero-friends.mp4"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => {
          setStarted(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-bottom-fade" aria-hidden="true" />
      <button
        type="button"
        className="hero-video-toggle"
        onClick={toggle}
        aria-label={playing ? LABELS[language].pause : LABELS[language].play}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M6 5h4v14H6zM14 5h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}
        </svg>
      </button>
    </>
  );
}