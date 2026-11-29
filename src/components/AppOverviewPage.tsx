import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Smartphone, type LucideIcon } from "lucide-react";
import { AppScreenshotGallery, type ScreenshotGallery } from "./AppScreenshotGallery";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { cn } from "../lib/utils";

type OverviewCard = { title: string; description: string };
type AppOverviewPath = "/apps/mini-rent-ledger" | "/apps/pocket-key-manager";

type AppOverviewPageProps = {
  name: string;
  appPath: AppOverviewPath;
  brand: { icon: string } | { wordmark: string };
  description: string;
  privacyNotice: string;
  audiences: readonly (OverviewCard & { Icon: LucideIcon })[];
  features: { title: string; description?: string; cards: readonly OverviewCard[] };
  workflow: { title: string; description?: string; steps: readonly OverviewCard[] };
  gallery?: ScreenshotGallery;
  privacy: {
    title: string;
    paragraphs: readonly string[];
    points: readonly string[];
    linkLabel: string;
    anchor?: string;
  };
  availability: { title: string; description?: string; status: string };
};

const sectionClass = "border-b border-[#1a1a1a] px-6 py-16 sm:py-20";
const cardClass = "rounded border border-[#1e1e1e] bg-[#111]";
const informationLinkClass =
  "inline-flex min-h-11 items-center gap-2 rounded border border-[#2a2a2a] bg-[#111] px-4 py-2 text-sm font-semibold text-[#f5f5f5]/75 transition-colors hover:border-[#fbbf24]/40 hover:text-[#fbbf24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbbf24]";

function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
        {label}
      </p>
      <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{title}</h2>
      {description && (
        <p className="mt-3 max-w-xl text-base leading-relaxed text-[#f5f5f5]/70">{description}</p>
      )}
    </div>
  );
}

function OverviewHero({
  name,
  brand,
  description,
  privacyNotice,
  availability,
}: Pick<
  AppOverviewPageProps,
  "name" | "brand" | "description" | "privacyNotice" | "availability"
>) {
  return (
    <section
      className={cn(
        "border-b border-[#1a1a1a] px-6 py-16 sm:py-24",
        "wordmark" in brand ? "bg-[#031729]" : "bg-[#100f0b]",
      )}
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
          End iT — App
        </p>
        <h1 className="mx-auto flex min-h-44 max-w-2xl flex-col items-center justify-center gap-4 text-4xl leading-tight font-black tracking-tight sm:min-h-48 sm:text-5xl md:text-6xl">
          {"wordmark" in brand ? (
            <img
              src={brand.wordmark}
              alt={name}
              width={1000}
              height={260}
              className="h-auto w-full"
            />
          ) : (
            <>
              <img
                src={brand.icon}
                alt=""
                width={96}
                height={96}
                className="size-20 rounded-2xl object-contain sm:size-24"
              />
              {name}
            </>
          )}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#f5f5f5]/80 sm:text-xl">
          {description}
        </p>
        <p className="mx-auto mt-6 max-w-xl rounded border border-[#fbbf24]/25 bg-[#fbbf24]/5 px-5 py-4 text-sm leading-relaxed font-medium text-[#fbbf24]">
          {privacyNotice}
        </p>
        <ul aria-label="Platform availability" className="mt-6 flex flex-wrap justify-center gap-3">
          {["Android", "iOS"].map((platform) => (
            <li
              key={platform}
              className="inline-flex items-center gap-2 rounded border border-[#f5f5f5]/15 bg-[#f5f5f5]/5 px-4 py-2.5 text-sm font-medium text-[#f5f5f5]/80"
            >
              <Smartphone size={16} aria-hidden="true" />
              {platform} · {availability.status}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AppOverviewPage({
  name,
  appPath,
  brand,
  description,
  privacyNotice,
  audiences,
  features,
  workflow,
  gallery,
  privacy,
  availability,
}: AppOverviewPageProps) {
  const privacyPath = `${appPath}/privacy` as const;
  const informationLinks = [
    { to: privacyPath, label: "Privacy Policy" },
    { to: `${appPath}/terms` as const, label: "Terms of Use" },
    { to: `${appPath}/support` as const, label: "Support" },
    { to: "/apps" as const, label: "All apps" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <SiteHeader />

      <main>
        <OverviewHero
          name={name}
          brand={brand}
          description={description}
          privacyNotice={privacyNotice}
          availability={availability}
        />

        <section className={sectionClass}>
          <div className="mx-auto max-w-6xl">
            <SectionHeading label="Built for" title={`Who uses ${name}`} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {audiences.map(({ title, description, Icon }) => (
                <article key={title} className={cn(cardClass, "p-6")}>
                  <span className="mb-4 flex size-10 items-center justify-center rounded-lg bg-[#fbbf24]/10 text-[#fbbf24]">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mb-2 text-sm font-bold">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#f5f5f5]/70">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={cn(sectionClass, "bg-[#0d0d0d]")}>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              label="Features"
              title={features.title}
              description={features.description}
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.cards.map(({ title, description }) => (
                <article key={title} className={cn(cardClass, "p-5")}>
                  <div aria-hidden="true" className="mb-3 h-0.5 w-8 rounded-full bg-[#fbbf24]" />
                  <h3 className="mb-2 text-sm font-bold">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#f5f5f5]/70">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              label="How it works"
              title={workflow.title}
              description={workflow.description}
            />
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {workflow.steps.map(({ title, description }, index) => (
                <li key={title} className={cn(cardClass, "flex gap-4 p-5")}>
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#fbbf24]/10 text-sm font-bold text-[#fbbf24]"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="mb-2 text-sm font-bold">{title}</h3>
                    <p className="text-sm leading-relaxed text-[#f5f5f5]/70">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {gallery && gallery.screenshots.length > 0 && (
          <section className={sectionClass}>
            <div className="mx-auto max-w-6xl">
              <SectionHeading
                label="In action"
                title={`See ${name} in action`}
                description={gallery.description}
              />
              <div className="mt-6">
                <AppScreenshotGallery {...gallery} />
              </div>
            </div>
          </section>
        )}

        <section id={privacy.anchor} className={cn(sectionClass, "scroll-mt-28 bg-[#0d0d0d]")}>
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:items-start">
            <div>
              <SectionHeading label="Privacy-first" title={privacy.title} />
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#f5f5f5]/75">
                {privacy.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <Link to={privacyPath} className={cn(informationLinkClass, "mt-6")}>
                {privacy.linkLabel}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <ul className={cn(cardClass, "space-y-3 p-6")}>
              {privacy.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#f5f5f5]/75"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#fbbf24]/10 text-[#fbbf24]">
                    <Check size={13} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={sectionClass}>
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              label="Availability"
              title={availability.title}
              description={availability.description}
            />
            <ul aria-label="Planned stores" className="mt-8 flex flex-wrap gap-4">
              {["Google Play", "App Store"].map((store) => (
                <li key={store} className={cn(cardClass, "min-w-36 px-5 py-3")}>
                  <p className="text-xs text-[#f5f5f5]/70">{availability.status}</p>
                  <p className="text-sm font-bold">{store}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-6 text-2xl font-black tracking-tight sm:text-3xl">App information</h2>
            <nav aria-label={`${name} app information`} className="flex flex-wrap gap-3">
              {privacy.anchor && (
                <a href={`#${privacy.anchor}`} className={informationLinkClass}>
                  Privacy overview
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              )}
              {informationLinks.map(({ to, label }) => (
                <Link key={to} to={to} className={informationLinkClass}>
                  {label}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
