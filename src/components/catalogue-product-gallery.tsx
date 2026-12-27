"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryImage } from "@/lib/product-gallery";

export function CatalogueProductGallery({ images, label }: { images: readonly GalleryImage[]; label: string }) {
  const [index, setIndex] = useState(0);
  const active = images[index];
  if (!active) return null;
  return (
    <section aria-label={label} className="min-w-0">
      <figure className="overflow-hidden rounded-xl border fine-rule bg-surface">
        <div className="relative aspect-square max-h-[570px] bg-[#e7e2d9]">
          <Image src={active.src} alt={active.alt} fill sizes="(max-width: 1024px) 92vw, 46vw" preload={index === 0} unoptimized={active.photo} className={"object-contain " + (active.detail ? "scale-[1.4]" : "")} />
          <span className="absolute left-3 top-3 rounded-md bg-background/95 px-2.5 py-1.5 text-xs font-semibold text-foreground">{active.photo ? (active.caption?.startsWith("Individual product reference") ? "Component reference photo" : /fabric texture reference|material on a sleeveless vest/.test(active.caption ?? "") ? "Material reference photo" : active.credit ? "External product reference" : "Product reference photo") : "Style reference"}</span>
          {images.length > 1 && <>
            <button type="button" aria-label="Previous image" onClick={() => setIndex((index + images.length - 1) % images.length)} className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border fine-rule bg-background/95 text-xl text-foreground">‹</button>
            <button type="button" aria-label="Next image" onClick={() => setIndex((index + 1) % images.length)} className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border fine-rule bg-background/95 text-xl text-foreground">›</button>
          </>}
          <span className="absolute bottom-3 right-3 rounded-md bg-background/95 px-2.5 py-1 text-xs text-foreground">{index + 1} / {images.length}</span>
        </div>
        <figcaption aria-live="polite" className="px-4 py-3 text-xs leading-5 text-text-soft">
          {active.caption}
          {active.credit && <span className="block">Photo: <a className="underline underline-offset-2" href={active.credit.url} target="_blank" rel="noreferrer">{active.credit.name}</a>{active.credit.license ? <> · <a className="underline underline-offset-2" href={active.credit.licenseUrl} target="_blank" rel="noreferrer">{active.credit.license}</a>{active.credit.modified ? " · resized/converted" : ""}</> : null}</span>}
        </figcaption>
      </figure>
      {images.length > 1 && <div className="mt-3 flex gap-2 overflow-x-auto pb-2" aria-label="Choose image">
        {images.map((frame, i) => <button type="button" key={frame.src + i} aria-label={"View image " + (i + 1) + ": " + frame.alt} aria-pressed={i === index} onClick={() => setIndex(i)} className={"relative h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 bg-[#e7e2d9] sm:h-20 sm:w-20 " + (index === i ? "border-accent" : "border-transparent")}>
          <Image src={frame.src} alt="" fill sizes="80px" unoptimized={frame.photo} className="object-contain" />
        </button>)}
      </div>}
      {!images.some((frame) => frame.photo) && <p className="mt-2 text-xs leading-5 text-text-soft">Ask us for current sample photos. Availability depends on the chosen variant.</p>}
    </section>
  );
}
