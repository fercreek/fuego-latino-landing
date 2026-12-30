"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // React does not write the muted attribute, and browsers only autoplay muted video.
    el.muted = true;
    el.play().catch(() => {});
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className={styles.film}>
      <video
        ref={video}
        poster="/images/salsa-bachata/poster.webp"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Clase abierta de Salsa y Bachata Fuego"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/videos/salsa-bachata-hero-sm.mp4" type="video/mp4" media="(max-width: 600px)" />
        <source src="/videos/salsa-bachata-hero.mp4" type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? "Pausar video" : "Reproducir video"}>
        <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M4 2h3.5v14H4zM10.5 2H14v14h-3.5z" : "M4 2l12 7-12 7z"} />
        </svg>
      </button>
    </div>
  );
}
