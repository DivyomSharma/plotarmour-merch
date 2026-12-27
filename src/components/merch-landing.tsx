"use client";

import { MerchBrand } from "@/components/merch-brand";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { type ReactNode } from "react";
import { buildWhatsAppLink } from "@/lib/contact";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { HeroAtmosphere } from "@/components/hero-atmosphere";
import { MagneticButton } from "@/components/magnetic-button";
import { catalogueEntries, catalogueGroups } from "@/lib/merch-range";
import { ProductGallery } from "@/components/product-gallery";
import { ScrollReveal } from "@/components/scroll-reveal";
import { orderSteps } from "@/lib/order-steps";
import { ThemeToggle } from "@/components/theme-toggle";
import { kits } from "@/lib/kits";
import { productionSamples } from "@/lib/production-samples";

const pastOrderPhotos = [
  { src: "/media/img_16.jpeg", alt: "White event T-shirt with a bold black print", caption: "Printed event T-shirt" },
  { src: "/media/img_24.jpeg", alt: "Front and chest branding on a charcoal pullover hoodie", caption: "Custom pullover hoodie, front branding" },
  { src: "/media/img_3.jpeg", alt: "Open black presentation box with a notebook and drinkware", caption: "Boxed drinkware and stationery" },
  { src: "/media/img_22.jpeg", alt: "Open presentation box with a white bottle, notebook and gold filler", caption: "Branded bottle and notebook set" },
] as const;

const stats = [
  { label: "Catalogue options", value: catalogueEntries.length + " styles" },
  { label: "Apparel MOQ", value: "10 pcs" },
  { label: "Fabric Range", value: "180-430 GSM" },
  { label: "Quote response", value: "Within 24 hours" },
];

const audiences = [
  {
    title: "Campuses & Clubs",
    description:
      "Fest merchandise, society drops, committee apparel, and batchwear with a stronger design point of view.",
  },
  {
    title: "Schools & Communities",
    description:
      "Farewell hoodies, house merchandise, and identity-led apparel programs that still feel premium.",
  },
  {
    title: "Startups & Brands",
    description:
      "Launch kits, internal merch, event drops, and branded apparel made to look consistent with modern brand systems.",
  },
  {
    title: "Corporate Teams",
    description:
      "Onboarding gifts, conference kits, team merchandise, and premium swag programs handled end to end.",
  },
];

const process = [
  {
    number: "01",
    title: "Brief",
    description:
      "You tell us the audience, budget band, quantity, and delivery timeline.",
  },
  {
    number: "02",
    title: "Concept",
    description:
      "We shape the product mix, design direction, finishes, and packaging route.",
  },
  {
    number: "03",
    title: "Approval",
    description:
      "Mockups, specifications, and commercial details are aligned before production.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "We produce, pack, sort, and deliver without sending you through vendor loops.",
  },
];

const reasons = [
  "Design-first thinking that still respects procurement realities.",
  "Low MOQ of 10 pieces per style for smaller internal or campus runs.",
  "One partner across design, sourcing, production, packaging, and dispatch.",
  "Fast execution without making the final output feel rushed.",
];

const packages = [
  {
    name: "Starter",
    range: "10-100 units",
    detail:
      "Best for internal teams, farewell runs, committee drops, and early-stage gifting.",
  },
  {
    name: "Growth",
    range: "100-500 units",
    detail:
      "Best for larger campus programs, onboarding waves, launch kits, and event merchandise.",
  },
  {
    name: "Scale",
    range: "500+ units",
    detail:
      "Best for national rollouts, large employee programs, and multi-location dispatch planning.",
  },
];

const customApparel = [
  { name: "Printed event tee", detail: "Standard cotton tee with one front print." },
  { name: "Branded pullover hoodie", detail: "Fleece hoodie with one small chest print." },
  { name: "Logo zip-up jacket", detail: "Standard full-zip jacket with one small chest logo." },
  { name: "Custom varsity jacket", detail: "Two-tone snap-front jacket with one standard chest logo." },
  { name: "Branded puffer jacket", detail: "Standard quilted jacket with one small chest logo." },
  { name: "Custom streetwear set", detail: "Matching zip jacket and cargo trousers with one jacket print. Fabric and wash to be confirmed." },
];

const trustMarks = [
  "Design to delivery",
  "Apparel MOQ 10 pcs",
  "Premium packaging",
  "Pan-India dispatch",
];

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-[color:var(--border-strong)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-text-soft">
      {children}
    </span>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface-card rounded-[28px] px-5 py-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-soft">
        {label}
      </p>
      <p className="mt-3 font-display text-2xl font-semibold tracking-[-0.05em] text-foreground md:text-[2rem]">
        {value}
      </p>
    </div>
  );
}

function AudienceCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="surface-card rounded-[28px] p-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-text">
        Built for
      </p>
      <h3 className="mt-4 font-display text-[1.7rem] font-semibold tracking-[-0.05em] text-foreground">
        {title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-text-soft">{description}</p>
    </div>
  );
}

function ProcessCard({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="surface-card rounded-[28px] p-6">
      <p className="font-display text-[2.5rem] font-semibold tracking-[-0.06em] text-accent-text">
        {number}
      </p>
      <h3 className="mt-6 font-display text-[1.5rem] font-semibold tracking-[-0.05em] text-foreground">
        {title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-text-soft">{description}</p>
    </div>
  );
}

function ReasonItem({ copy }: { copy: string }) {
  return (
    <div className="surface-card rounded-[24px] px-5 py-5">
      <div className="flex items-start gap-4">
        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-accent" />
        <p className="text-sm leading-7 text-foreground">{copy}</p>
      </div>
    </div>
  );
}

function KitCard({
  name,
  summary,
  audience,
  slug,
}: {
  name: string;
  summary: string;
  audience: string;
  slug: string;
}) {
  return (
    <a
      href={`/kits/${slug}`}
      className="surface-card flex h-full flex-col rounded-[28px] p-6 transition-colors hover:border-[color:var(--border-strong)]"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-text">
        {audience}
      </p>
      <h3 className="mt-4 font-display text-[1.5rem] font-semibold tracking-[-0.05em] text-foreground">
        {name}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-text-soft">{summary}</p>
      <span className="mt-6 text-sm font-semibold text-foreground">
        Explore kit &rarr;
      </span>
    </a>
  );
}

function PackageCard({
  name,
  range,
  detail,
}: {
  name: string;
  range: string;
  detail: string;
}) {
  return (
    <div className="surface-card rounded-[30px] p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-text-soft">
        {range}
      </p>
      <h3 className="mt-6 font-display text-[2rem] font-semibold tracking-[-0.06em] text-foreground">
        {name}
      </h3>
      <p className="mt-4 text-sm leading-7 text-text-soft">{detail}</p>
      <div className="mt-8">
        <MagneticButton href={`/order?kit=${encodeURIComponent(name)}`} className="w-full justify-center" invert>
          Get a quote
        </MagneticButton>
      </div>
    </div>
  );
}

export function MerchLanding({ faq }: { faq?: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const wordY = useTransform(
    scrollYProgress,
    [0, 0.2],
    [0, shouldReduceMotion ? 0 : -50],
  );

  const quickWhatsAppLink = buildWhatsAppLink(
    "Hi PlotArmour Merch, we want a quote for bulk merch.",
  );

  return (
    <div className="relative overflow-x-clip bg-background pb-20 text-foreground sm:pb-0">
      <FloatingWhatsApp />

      <header className="sticky top-0 z-40 border-b fine-rule bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 md:px-6">
          <MerchBrand />

          <nav className="hidden items-center gap-6 text-sm text-text-soft md:flex">
            <a
              href="#audiences"
              className="transition-colors hover:text-foreground"
            >
              Who it&apos;s for
            </a>
            <Link
              href="/catalogue"
              className="transition-colors hover:text-foreground"
            >
              Catalogue
            </Link>
            <a href="#kits" className="transition-colors hover:text-foreground">
              Kits
            </a>
            <Link href="/guides" className="transition-colors hover:text-foreground">Buying guides</Link>
            <a
              href="#process"
              className="transition-colors hover:text-foreground"
            >
              Process
            </a>
            <a
              href="#custom-apparel"
              className="transition-colors hover:text-foreground"
            >
              Custom apparel
            </a>
            <a
              href="/order"
              className="transition-colors hover:text-foreground"
            >
              Get a quote
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <MagneticButton href="/order" className="hidden md:inline-flex">
              Get a quote
            </MagneticButton>
          </div>
        </div>
      </header>

      <main>
        <section
          id="top"
          className="hero-grid relative overflow-hidden border-b fine-rule"
        >
          <HeroAtmosphere />

          <motion.div
            style={{ y: wordY }}
            className="pointer-events-none absolute top-10 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-display text-[12vw] font-semibold tracking-[-0.08em] text-foreground/[0.035] xl:block"
            aria-hidden="true"
          >
            PLOTARMOUR MERCH
          </motion.div>

          <div className="mx-auto flex min-h-[480px] max-w-7xl items-center justify-center px-4 py-14 md:px-6 lg:py-18">
            <ScrollReveal
              eager
              className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
            >
              <SectionEyebrow>
                Bulk merch and gifting, handled end to end
              </SectionEyebrow>
              <h1 className="mt-7 font-display text-[3rem] font-semibold leading-[0.92] tracking-[-0.08em] text-foreground sm:text-[3.85rem] xl:text-[4.75rem]">
                Your merchandise partner, from concept to doorstep.
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-text-soft md:text-lg">
                Custom apparel, employee kits, event merchandise and corporate
                gifting, sourced, customised and delivered under one roof. One
                quotation, one point of contact. Got a budget per head? Tell us
                and we will build the package.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <MagneticButton href="/order">Get a quote</MagneticButton>
                <MagneticButton href="/catalogue" invert>
                  Browse catalogue
                </MagneticButton>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                {trustMarks.map((mark) => (
                  <span
                    key={mark}
                    className="rounded-full border border-[color:var(--border)] px-4 py-2 text-xs text-text-soft"
                  >
                    {mark}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section id="products" className="section-shell border-b fine-rule px-4 py-9 md:px-6 md:py-14">
          <div className="mx-auto max-w-7xl">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div><p className="text-xs font-semibold uppercase tracking-[0.13em] text-text-soft">Browse by category</p><h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">Find the right merch.</h2></div>
              <Link href="/catalogue" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Explore all {catalogueEntries.length} products ↗</Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {catalogueGroups.map((group) => {
                const entry = catalogueEntries.find((item) => item.group === group && item.image);
                return <Link key={group} href={"/catalogue?category=" + encodeURIComponent(group)} className="group overflow-hidden rounded-xl border fine-rule bg-surface">
                  {entry?.image && <div className="relative aspect-[5/4] bg-[#e5dfd4]"><Image fill src={entry.image} alt="" sizes="(max-width: 640px) 45vw, 20vw" className="object-contain transition-transform duration-300 group-hover:scale-[1.04]" /></div>}
                  <div className="flex items-center justify-between gap-2 p-3 text-sm font-semibold text-foreground"><span>{group}</span><span aria-hidden>↗</span></div>
                </Link>;
              })}
            </div>
            <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold"><Link href="/bulk-corporate-jackets" className="underline underline-offset-4">Compare corporate jackets</Link><Link href="/kits" className="underline underline-offset-4">Explore ready-made kits</Link></div>
          </div>
        </section>

          <section id="past-orders" aria-labelledby="past-orders-heading" className="section-shell border-b fine-rule px-4 py-10 md:px-6 md:py-14">
            <div className="mx-auto max-w-7xl">
              <div className="mb-8 grid items-end gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
                <div>
                  <SectionEyebrow>Past orders</SectionEyebrow>
                  <h2 id="past-orders-heading" className="mt-5 max-w-2xl font-display text-[2.4rem] font-semibold leading-[0.98] tracking-[-0.06em] text-foreground md:text-[3rem]">
                    Real merch, made for real teams.
                  </h2>
                </div>
                <p className="max-w-md text-base leading-8 text-text-soft">
                  See how custom prints, branding and packaging came together on previous orders. Photographed examples from previous orders.
                </p>
              </div>
              <ProductGallery images={pastOrderPhotos} label="Past PlotArmour Merch orders" wide manualStart />
              <div className="mt-8"><MagneticButton href="/order">Get a quote for your order</MagneticButton></div>
              <div className="mt-8 border-t fine-rule pt-7">
                <SectionEyebrow>From the sample room</SectionEyebrow>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                  A closer look at the garments.
                </h3>
                <p className="mb-6 mt-3 max-w-xl text-sm leading-6 text-text-soft">
                  Real sample photos showing fit and finishing. See each product page for the specifications of the style you want to order.
                </p>
                <ProductGallery images={productionSamples} label="Real garment samples" wide manualStart unoptimized />
              </div>
            </div>
          </section>

        <section className="section-shell border-b fine-rule px-4 py-10 md:px-6 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => (
              <ScrollReveal key={stat.label} delay={index * 0.06}>
                <StatCard {...stat} />
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section
          id="audiences"
          className="section-shell border-b fine-rule px-4 py-16 md:px-6 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <SectionEyebrow>Who it&apos;s for</SectionEyebrow>
              <div className="mt-6 max-w-3xl">
                <h2 className="font-display text-[2.4rem] font-semibold leading-[0.98] tracking-[-0.06em] text-foreground md:text-[4rem]">
                  Built for institutions, teams, and brands that need
                  merchandise to feel well made.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-text-soft">
                  From one team uniform to a multi-location gifting programme, we help you choose the product, confirm the finish and coordinate delivery.
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
              {audiences.map((audience, index) => (
                <ScrollReveal key={audience.title} delay={index * 0.06}>
                  <AudienceCard {...audience} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="kits"
          className="section-shell border-b fine-rule px-4 py-16 md:px-6 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <SectionEyebrow>Ready-made kits</SectionEyebrow>
              <h2 className="mt-6 max-w-3xl font-display text-[2.4rem] font-semibold leading-[0.98] tracking-[-0.06em] text-foreground md:text-[4rem]">
                Come with a budget. We build the whole package.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-text-soft">
                Start from a curated kit or tell us your headcount and what
                you want included. We can tailor the contents, branding and packaging.
              </p>
            </ScrollReveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {kits.map((kit, index) => (
                <ScrollReveal key={kit.name} delay={index * 0.05}>
                  <KitCard {...kit} />
                </ScrollReveal>
              ))}
            </div>
            <Link
              href="/kits"
              className="mt-8 inline-flex text-sm font-semibold text-foreground underline decoration-[color:var(--border-strong)] underline-offset-4"
            >
              View all kits
            </Link>
          </div>
        </section>

        <section
          id="process"
          className="section-shell border-b fine-rule px-4 py-16 md:px-6 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <SectionEyebrow>Process</SectionEyebrow>
              <h2 className="mt-6 max-w-3xl font-display text-[2.4rem] font-semibold leading-[0.98] tracking-[-0.06em] text-foreground md:text-[4rem]">
                A simple production flow that feels dependable from brief to
                delivery.
              </h2>
            </ScrollReveal>

            <div className="mt-10 grid gap-6 lg:grid-cols-4">
              {process.map((step, index) => (
                <ScrollReveal key={step.number} delay={index * 0.07}>
                  <ProcessCard {...step} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell border-b fine-rule px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <ScrollReveal>
              <SectionEyebrow>Why PlotArmour</SectionEyebrow>
              <h2 className="mt-6 max-w-2xl font-display text-[2.4rem] font-semibold leading-[0.98] tracking-[-0.06em] text-foreground md:text-[4rem]">
                Sleek enough for modern brands, operational enough for bulk
                execution.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-text-soft">
                Teams buying in bulk want quality, clarity and delivery without
                friction. The way we work is built around exactly that.
              </p>
            </ScrollReveal>

            <div className="grid gap-4">
              {reasons.map((reason, index) => (
                <ScrollReveal key={reason} delay={index * 0.06}>
                  <ReasonItem copy={reason} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="custom-apparel"
          aria-labelledby="custom-apparel-heading"
          className="section-shell border-b fine-rule px-4 py-16 md:px-6 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <SectionEyebrow>Made to order</SectionEyebrow>
              <h2 id="custom-apparel-heading" className="mt-6 max-w-3xl font-display text-[2.4rem] font-semibold leading-[0.98] tracking-[-0.06em] text-foreground md:text-[4rem]">
                Custom apparel beyond the catalogue
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-text-soft">
                Ask about branded teamwear, batchwear or a custom apparel run. Tell us the quantity, fabric, artwork and delivery date so we can confirm what we can make.
              </p>
            </ScrollReveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {customApparel.map(({ name, detail }) => (
                <article key={name} className="surface-card flex flex-col rounded-[28px] p-6">
                  <h3 className="font-display text-xl font-semibold text-foreground">{name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-text-soft">{detail}</p>
                  <Link className="mt-5 text-sm font-semibold text-foreground underline underline-offset-4"
                    href={`/order?kit=${encodeURIComponent(name)}`}
                    aria-label={`Get a quote for ${name}`}>
                    Get a quote
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell border-b fine-rule px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <SectionEyebrow>Order bands</SectionEyebrow>
                  <h2 className="mt-6 font-display text-[2.4rem] font-semibold leading-[0.98] tracking-[-0.06em] text-foreground md:text-[4rem]">
                    Clear entry points for small, mid-scale, and large bulk
                    programs.
                  </h2>
                </div>
                <p className="max-w-xl text-base leading-8 text-text-soft">
                  Choose the order size that matches your brief, or share your
                  exact quantity when you request a quote.
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {packages.map((pack, index) => (
                <ScrollReveal key={pack.name} delay={index * 0.05}>
                  <PackageCard {...pack} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell border-b fine-rule px-4 py-12 md:px-6 md:py-16" aria-labelledby="buying-guides-heading">
          <div className="mx-auto max-w-7xl">
            <SectionEyebrow>Buying guides</SectionEyebrow>
            <h2 id="buying-guides-heading" className="mt-5 font-display text-3xl font-semibold tracking-tight text-foreground">
              Plan your order before you ask for a quote.
            </h2>
            <div className="mt-5 flex flex-wrap gap-5 text-sm font-semibold text-foreground">
              <Link href="/guides/college-fest-merch-checklist" className="underline underline-offset-4">College fest merch checklist</Link>
              <Link href="/guides/employee-welcome-kit-checklist" className="underline underline-offset-4">Employee welcome kit checklist</Link>
              <Link href="/guides" className="underline underline-offset-4">View all guides</Link>
            </div>
          </div>
        </section>

        {faq ? (
          <section id="faq" className="section-shell border-b fine-rule px-4 py-16 md:px-6 md:py-24">
            <div className="mx-auto max-w-7xl">{faq}</div>
          </section>
        ) : null}

        <section className="section-shell px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <ScrollReveal>
              <SectionEyebrow>Order Flow</SectionEyebrow>
              <h2 className="mt-6 max-w-2xl font-display text-[2.8rem] font-semibold leading-[0.96] tracking-[-0.07em] text-foreground md:text-[4.6rem]">
                Tell us what you need. We will quote it properly.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-text-soft">
                Everything starts with a short enquiry. You get a reply with a
                real quote, not a checkout page, and nothing is produced until
                you have approved it.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <MagneticButton href="/order">Get a quote</MagneticButton>
                <MagneticButton
                  href={quickWhatsAppLink}
                  target="_blank"
                  rel="noreferrer"
                  invert
                >
                  WhatsApp us
                </MagneticButton>
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={0.1}
              className="surface-panel rounded-[30px] p-6 md:p-8"
            >
              <div className="grid gap-4">
                {orderSteps.map((item, index) => (
                  <div
                    key={item}
                    className="flex items-start gap-4 rounded-[22px] border border-[color:var(--border)] px-4 py-4"
                  >
                    <span className="font-display text-xl text-accent-text">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-7 text-text-soft">{item}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
    </div>
  );
}
