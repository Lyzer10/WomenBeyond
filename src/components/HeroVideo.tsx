"use client";

import { useEffect, useRef, useState } from "react";

/** Silent, looping hero video. The hero photo stays visible until it plays. */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    // People who ask their device for less motion see the photo instead.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().catch(() => {});
  }, []);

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
        onPlaying={() => setStarted(true)}
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-bottom-fade" aria-hidden="true" />
    </>
  );
}
