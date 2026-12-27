import Link from "next/link";
import type { ReactNode } from "react";
import { MerchBrand } from "@/components/merch-brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { getOwnerDashboardPath } from "@/lib/internal-routes";

const navigation = [
  { href: "/catalogue", label: "Catalogue" },
  { href: "/kits", label: "Kits" },
  { href: "/guides", label: "Buying guides" },
];

const navLink = "inline-flex min-h-11 items-center text-text-soft transition-colors hover:text-foreground hover:underline underline-offset-4";

export function WorkspaceShell({
  eyebrow,
  title,
  description,
  children,
  titleClassName,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  titleClassName?: string;
  compact?: boolean;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b fine-rule">
        <div className="border-b fine-rule">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-5 px-4 py-2 sm:flex-nowrap sm:gap-x-6 md:px-6">
            <MerchBrand className="mr-auto" />
            <ThemeToggle />
            <nav aria-label="Merch" className="flex w-full flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:w-auto sm:gap-x-5 sm:text-sm">
              {navigation.map(({ href, label }) => (
                <Link key={href} href={href} className={navLink}>
                  {label}
                </Link>
              ))}
              <Link
                href="/order"
                className="ml-auto inline-flex min-h-11 shrink-0 items-center rounded-full bg-accent px-3 text-[13px] font-semibold text-white transition-colors hover:bg-accent/90 sm:px-4 sm:text-sm"
              >
                Get a quote
              </Link>
              {eyebrow === "Owner dashboard" ? (
                <Link href={getOwnerDashboardPath()} className={navLink}>
                  Internal View
                </Link>
              ) : null}
            </nav>
          </div>
        </div>

        <div className={`mx-auto max-w-7xl px-4 md:px-6 ${compact ? "py-4 sm:py-5" : "py-8 sm:py-10 lg:py-12"}`}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-soft">
            {eyebrow}
          </p>
          <h1
            className={`mt-2 max-w-5xl text-balance font-display font-semibold ${compact ? "text-3xl sm:text-4xl tracking-tight" : `text-[clamp(2.25rem,5.5vw,4.5rem)] ${titleClassName ?? "leading-[1.04] tracking-[-0.06em]"}`}`}
          >
            {title}
          </h1>
          <p className={`${compact ? "mt-2" : "mt-4"} max-w-3xl text-sm leading-relaxed text-text-soft md:text-base`}>
            {description}
          </p>
        </div>
      </header>
      {children}
    </div>
  );
}
