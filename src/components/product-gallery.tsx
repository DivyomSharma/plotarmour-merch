"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryImage } from "@/lib/product-gallery";
import styles from "./product-gallery.module.css";

export function ProductGallery({
  images,
  label,
  priority = false,
  embedded = false,
  wide = false,
  manualStart = false,
  unoptimized = false,
  sizes = wide ? "(max-width: 640px) 68vw, 28vw" : "(max-width: 768px) 62vw, 32vw",
}: {
  images: readonly GalleryImage[];
  label: string;
  priority?: boolean;
  embedded?: boolean;
  wide?: boolean;
  manualStart?: boolean;
  unoptimized?: boolean;
  sizes?: string;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pauseOffset = useRef(0);
  const [paused, setPaused] = useState(manualStart);
  const [visible, setVisible] = useState(false);
  const canLoop = images.length > 1;

  useEffect(() => {
    const element = viewport.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (viewport.current) viewport.current.scrollLeft = paused ? pauseOffset.current : 0;
  }, [paused]);

  const togglePlayback = () => {
    if (!paused && track.current) {
      const transform = getComputedStyle(track.current).transform;
      pauseOffset.current = transform === "none" ? 0 : Math.max(0, -new DOMMatrixReadOnly(transform).m41);
    }
    setPaused(!paused);
  };

  if (!images.length) return null;
  const manual = paused || !canLoop;
  return (
    <section
      aria-label={label}
      className={`${styles.gallery} ${wide ? styles.wide : ""} ${embedded ? "" : "rounded-[30px] border fine-rule"}`}
      data-marquee
      data-manual={manual}
      data-full-single={manualStart && !canLoop ? true : undefined}
      data-visible={visible}
    >
      <div ref={viewport} className={styles.viewport} tabIndex={canLoop ? 0 : undefined}
        aria-label={canLoop ? "Image strip" : undefined}>
        <div ref={track} className={styles.track}>
          {Array.from({ length: canLoop ? 2 : 1 }, (_, copy) => (
            <ul key={copy} className={`${styles.group} ${copy ? styles.clone : ""}`} aria-hidden={copy ? true : undefined}>
              {images.map((frame, index) => (
                <li key={`${frame.src}-${index}`} className={styles.tile}>
                  <figure>
                    <div className={styles.picture}>
                      <Image src={frame.src} alt={copy ? "" : frame.alt} sizes={sizes} fill unoptimized={unoptimized}
                        preload={priority && !copy && index === 0} draggable={false}
                        className={frame.detail ? styles.detail : undefined} />
                    </div>
                    {frame.caption ? <figcaption className={styles.caption}>{frame.caption}</figcaption> : null}
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      {canLoop ? (
        <div className={styles.controls}>
          <span>{paused ? "Scroll to browse" : "Moving image strip"}</span>
          <button type="button" onClick={togglePlayback} className={styles.control}>
            {paused ? "Play strip" : "Pause strip"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
