"use client";

import { useState } from "react";

export function ShareLink({ title, label = "Share product" }: { title: string; label?: string }) {
  const [status, setStatus] = useState("");
  const [showUrl, setShowUrl] = useState(false);
  async function share() {
    const url = window.location.href;
    setStatus("");
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        setStatus("Link copied");
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
    setShowUrl(true);
    setStatus("Copy this link");
  }
  return (
    <div className="relative">
      <button type="button" onClick={share} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border fine-rule bg-surface px-4 text-sm font-semibold text-foreground hover:border-accent">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4" /></svg>
        {label}
      </button>
      <span role="status" className="absolute right-0 top-full z-20 whitespace-nowrap rounded bg-background text-xs text-text-soft">{status}</span>
      {showUrl && <div className="absolute right-0 top-[calc(100%+1.5rem)] z-20 w-60 rounded-lg border fine-rule bg-surface p-2 shadow-lg"><input aria-label="Shareable link" className="w-full border fine-rule p-2 text-xs" readOnly value={window.location.href} onFocus={(e) => e.currentTarget.select()} /><button className="mt-1 min-h-10 text-xs underline" type="button" onClick={() => setShowUrl(false)}>Close</button></div>}
    </div>
  );
}
