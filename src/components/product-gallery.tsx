"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { GalleryImage } from "@/lib/product-gallery";

const arrowClass =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[color:var(--border-strong)] bg-surface text-foreground outline-offset-2 hover:border-accent focus-visible:outline-2 focus-visible:outline-accent";

export function ProductGallery({
  images,
  label,
  priority = false,
  embedded = false,
  sizes = "(max-width: 1023px) 100vw, 55vw",
}: {
  images: readonly GalleryImage[];
  label: string;
  priority?: boolean;
  embedded?: boolean;
  sizes?: string;
}) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const count = images.length;
  const current = count ? index % count : 0;
  const image = images[current];
  if (!image) return null;
  const interactive = count > 1;

  const move = (step: number) => {
    setIndex((previous) => (previous % count + step + count) % count);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!interactive || event.altKey || event.metaKey || event.ctrlKey) return;
    switch (event.key) {
      case "ArrowLeft":
        move(-1);
        break;
      case "ArrowRight":
        move(1);
        break;
      case "Home":
        setIndex(0);
        break;
      case "End":
        setIndex(count - 1);
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive || event.pointerType !== "touch" || !event.isPrimary) return;
    touchStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    if (!start || event.pointerId !== start.id) return;
    touchStart.current = null;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.3) move(dx < 0 ? 1 : -1);
  };

  return (
    <section
      aria-label={label}
      aria-roledescription={interactive ? "carousel" : undefined}
      onKeyDown={onKeyDown}
      className={`min-w-0 overflow-hidden bg-surface ${embedded ? "" : "rounded-[30px] border fine-rule"}`}
    >
      <div
        className="relative aspect-square overflow-hidden bg-[#dfd9ce]"
        style={interactive ? { touchAction: "pan-y pinch-zoom" } : undefined}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { touchStart.current = null; }}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload={priority && current === 0}
          sizes={sizes}
          draggable={false}
          className={`object-contain ${image.detail ? "scale-[1.8]" : ""}`}
        />
      </div>

      {interactive ? (
        <div className="flex items-center justify-between gap-2 border-t fine-rule px-4 py-3 sm:px-6">
          <button type="button" className={arrowClass} onClick={() => move(-1)} aria-label="Previous image">
            <span aria-hidden="true">&larr;</span>
          </button>
          <div aria-live="polite" aria-atomic="true" className="text-center text-xs tabular-nums text-text-soft">
            {current + 1} / {count}
            <span className="sr-only">: {image.alt}</span>
          </div>
          <button type="button" className={arrowClass} onClick={() => move(1)} aria-label="Next image">
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
      ) : null}

      {image.caption ? (
        <p className="px-5 py-4 text-xs leading-5 text-text-soft md:px-7">{image.caption}</p>
      ) : null}
    </section>
  );
}
