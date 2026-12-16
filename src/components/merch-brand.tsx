import Image from "next/image";
import Link from "next/link";

export function MerchBrand({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="PlotArmour Merch home"
      className={`inline-flex min-h-11 w-fit shrink-0 items-center gap-2.5 ${className}`}
    >
      <Image
        src="/brand/studio-logo-mark.png"
        alt=""
        width={200}
        height={251}
        unoptimized
        className="merch-brand-mark h-6 w-auto"
      />
      <span className="font-display text-[15px] font-semibold tracking-[-0.01em]">
        <span style={{ fontFamily: "Arial, Helvetica, sans-serif", fontWeight: 400, fontStyle: "normal", letterSpacing: "-0.025em" }}>PLOTARMOUR</span>{" "}
        <span className="text-text-soft">Merch</span>
      </span>
    </Link>
  );
}
