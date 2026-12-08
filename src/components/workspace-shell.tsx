import Link from "next/link";
import { MerchBrand } from "@/components/merch-brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { ReactNode } from "react";
import { getOwnerDashboardPath } from "@/lib/internal-routes";

export function WorkspaceShell({
  eyebrow,
  title,
  description,
  children,
  titleClassName,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  titleClassName?: string;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b fine-rule">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:px-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <MerchBrand className="mb-6" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-soft">
              {eyebrow}
            </p>
            <h1
              className={`mt-4 font-display text-[2.6rem] font-semibold tracking-[-0.06em] md:text-[4.4rem] ${titleClassName ?? ""}`}
            >
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-text-soft md:text-base">
              {description}
            </p>
          </div>

          <nav aria-label="Merch" className="flex flex-wrap items-center gap-3 text-sm">
            <Link
              href="/catalogue"
              className="rounded-full border border-[color:var(--border-strong)] px-4 py-2 text-text-soft transition-colors hover:text-foreground"
            >
              Catalogue
            </Link>
            <Link href="/kits" className="rounded-full border border-[color:var(--border-strong)] px-4 py-2 text-text-soft transition-colors hover:text-foreground">
              Kits
            </Link>
            <Link href="/guides" className="rounded-full border border-[color:var(--border-strong)] px-4 py-2 text-text-soft transition-colors hover:text-foreground">
              Buying guides
            </Link>
            <Link
              href="/order"
              className="rounded-full border border-accent bg-accent px-4 py-2 font-semibold text-white"
            >
              Get a quote
            </Link>
            <ThemeToggle />
            {eyebrow === "Owner dashboard" ? (
              <Link
                href={getOwnerDashboardPath()}
                className="rounded-full border border-[color:var(--border-strong)] px-4 py-2 text-text-soft transition-colors hover:text-foreground"
              >
                Internal View
              </Link>
            ) : null}
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}
