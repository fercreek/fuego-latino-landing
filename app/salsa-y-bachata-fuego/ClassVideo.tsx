"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

type Clip = { src: string; smallSrc?: string; poster: string; label: string };

/** People who asked for less motion or less data get the still frame and a play button. */
const prefersStill = () => {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(connection?.saveData);
};

/**
 * One or more silent loops that share a pause button. They play only while on
 * screen, and nothing downloads until then.
 */
export function ClassVideo({ clips, className }: { clips: Clip[]; className: string }) {
  const box = useRef<HTMLDivElement>(null);
  const wanted = useRef(true);
  const started = useRef(false);
  const [playing, setPlaying] = useState(false);

  const setAll = (play: boolean) => {
    box.current?.querySelectorAll("video").forEach((video) => {
      if (!play) return video.pause();
      if (!video.offsetParent) return;
      // React does not write the muted attribute, and browsers only autoplay muted video.
      video.muted = true;
      // Safari picks the source before layout and takes the large file on a phone; loading again re-reads the media query.
      if (!started.current && video.querySelectorAll("source").length > 1) video.load();
      video.play().catch(() => {});
    });
    if (play) started.current = true;
  };

  useEffect(() => {
    if (!box.current) return;
    wanted.current = !prefersStill();
    const observer = new IntersectionObserver(([entry]) => setAll(entry.isIntersecting && wanted.current), {
      threshold: 0.15,
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    wanted.current = !playing;
    setAll(wanted.current);
  };

  return (
    <div className={className} ref={box}>
      {clips.map((clip, i) => (
        <video
          key={clip.src}
          poster={clip.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={clip.label}
          onPlay={i === 0 ? () => setPlaying(true) : undefined}
          onPause={i === 0 ? () => setPlaying(false) : undefined}
        >
          {clip.smallSrc && <source src={clip.smallSrc} type="video/mp4" media="(max-width: 600px)" />}
          <source src={clip.src} type="video/mp4" />
        </video>
      ))}
      <button className={styles.playback} type="button" onClick={toggle} aria-label={playing ? "Pausar video" : "Reproducir video"}>
        <svg viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M4 2h3.5v14H4zM10.5 2H14v14h-3.5z" : "M4 2l12 7-12 7z"} />
        </svg>
      </button>
    </div>
  );
}
