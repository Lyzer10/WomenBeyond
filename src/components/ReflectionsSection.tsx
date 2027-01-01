"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "./LanguageProvider";

export function ReflectionsSection() {
  const { content, language } = useLanguage();
  const { reflections } = content;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const count = reflections.items.length;
  const sw = language === "sw";

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || hovered || count < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % count);
    }, 14000);
    return () => window.clearInterval(timer);
  }, [count, hovered, playing]);

  function move(step: number) {
    setPlaying(false);
    setIndex(i => (i + step + count) % count);
  }

  return (
    <section id="reflections" className="reflection-strip" aria-label={reflections.eyebrow}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div className="container-wide reflection-spread">
        <div className="reflection-index">
          <h2 className="eyebrow">{reflections.eyebrow}</h2>
          <div className="slide-buttons">
            <button type="button" onClick={() => move(-1)} aria-label={sw ? "Tafakari iliyotangulia" : "Previous reflection"}>←</button>
            <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? (sw ? "Sitisha" : "Pause slideshow") : (sw ? "Endelea" : "Play slideshow")}>{playing ? "Ⅱ" : "▷"}</button>
            <button type="button" onClick={() => move(1)} aria-label={reflections.buttonLabel}>→</button>
          </div>
          <span className="slide-count">{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        </div>
        <div className="slide-lines" aria-live={playing ? "off" : "polite"} aria-atomic="true">
          {reflections.items.map((item, i) => (
            <div key={i} className="slide-line" aria-hidden={index !== i}>
              <blockquote>{item.quote}</blockquote><p>{item.prompt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
