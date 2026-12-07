import { ImageResponse } from "next/og";

export const merchShareSize = { width: 1200, height: 630 };
export const merchShareAlt = "PlotArmour Merch: bulk merch and corporate gifting";

export function renderMerchShareImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          background: "#0b0b0d",
          color: "#f4f0e8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30 }}>
          <svg width="52" height="52" viewBox="0 0 64 64" aria-hidden="true">
            <path d="M17 43 32 14l15 29" fill="none" stroke="#FAFAFA" strokeLinecap="square" strokeLinejoin="miter" strokeWidth="6" />
            <path d="M21 49h22" fill="none" stroke="#FAFAFA" strokeLinecap="square" strokeWidth="5" />
          </svg>
          <span>PlotArmour Merch</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 80, letterSpacing: "-4px", lineHeight: 1.08 }}>
            Bulk merch and gifting.
          </div>
          <div style={{ display: "flex", fontSize: 29, color: "#c4bdb3" }}>
            Branded apparel, event kits and employee welcome kits.
          </div>
        </div>
        <div style={{ display: "flex", borderTop: "1px solid #504c47", paddingTop: 20, fontSize: 23, color: "#c4bdb3" }}>
          merch.plotarmour.in
        </div>
      </div>
    ),
    merchShareSize,
  );
}
