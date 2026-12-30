"use client";

import Image from "next/image";
import { useRef } from "react";
import styles from "./page.module.css";

/**
 * The school logo with a flame that crosses its letters once and then follows the
 * pointer. The light uses the screen blend, so the white background never changes.
 */
export function FireLogo({ sizes, priority }: { sizes: string; priority?: boolean }) {
  const box = useRef<HTMLDivElement>(null);

  const follow = (event: React.PointerEvent) => {
    if (!box.current || event.pointerType !== "mouse") return;
    const area = box.current.getBoundingClientRect();
    box.current.style.setProperty("--x", `${event.clientX - area.left}px`);
    box.current.style.setProperty("--y", `${event.clientY - area.top}px`);
  };

  return (
    <div className={styles.logo} ref={box} onPointerMove={follow}>
      <Image
        src="/images/salsa-bachata/logo.webp"
        alt="Salsa y Bachata Fuego, escuela de baile"
        width={1560}
        height={772}
        sizes={sizes}
        priority={priority}
      />
      <span className={styles.flame} aria-hidden="true" />
      <span className={styles.ember} aria-hidden="true" />
    </div>
  );
}
