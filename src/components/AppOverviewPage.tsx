import type { AriaAttributes, ComponentType } from "react";
import { cn } from "../lib/utils";
import { AppScreenshotGallery, type ScreenshotGallery } from "./AppScreenshotGallery";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

type OverviewCard = { title: string; description: string };

type AppOverviewPageProps = {
  name: string;
  appPath: string;
  icon: string;
  description: string;
  privacyNotice: string;
  audiences: readonly (OverviewCard & {
    Icon: ComponentType<{ size?: number; "aria-hidden"?: AriaAttributes["aria-hidden"] }>;
  })[];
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
  includeAllAppsLink?: boolean;
};

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function AndroidIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.7 9.05 7.4c1.42.07 2.38.77 3.2.77.81 0 2.35-.95 3.96-.8 1.63.1 2.86.74 3.66 1.92-3.39 1.97-2.83 6.47.83 7.87-.74 2.06-1.71 4.09-3.65 5.12zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

export function AppOverviewPage({
  name,
  appPath,
  icon,
  description,
  privacyNotice,
  audiences,
  features,
  workflow,
  gallery,
  privacy,
  availability,
  includeAllAppsLink,
}: AppOverviewPageProps) {
  const informationLinks = [
    ...(privacy.anchor ? [{ href: `#${privacy.anchor}`, label: "Privacy overview" }] : []),
    { href: `${appPath}/privacy`, label: "Privacy Policy" },
    { href: `${appPath}/terms`, label: "Terms of Use" },
    { href: `${appPath}/support`, label: "Support" },
    ...(includeAllAppsLink ? [{ href: "/apps", label: "All apps" }] : []),
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <SiteHeader />

      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden border-b border-[#1a1a1a] px-6 py-24 sm:py-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fbbf24] opacity-[0.05] blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
              End iT — App
            </p>
            <div className="mb-8 flex justify-center">
              <img
                src={icon}
                alt={`${name} icon`}
                className="h-20 w-20 rounded-2xl object-contain sm:h-24 sm:w-24"
              />
            </div>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">{name}</h1>
            <p className="mx-auto mt-5 max-w-xl text-xl leading-relaxed text-[#f5f5f5]/70">
              {description}
            </p>
            <p className="mt-3 text-base text-[#f5f5f5]/60">{`${availability.title}.`}</p>

            <div className="mx-auto mt-8 max-w-xl rounded border border-[#fbbf24]/20 bg-[#fbbf24]/5 px-6 py-4 text-sm font-medium text-[#fbbf24]/80">
              {privacyNotice}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                disabled
                aria-disabled="true"
                title={`Android release ${availability.status}`}
                className="inline-flex cursor-not-allowed items-center gap-2.5 rounded border border-[#2a2a2a] bg-[#111] px-6 py-3 text-sm font-semibold text-[#f5f5f5]/30"
              >
                <AndroidIcon />
                Android
              </button>
              <button
                disabled
                aria-disabled="true"
                title={`iOS release ${availability.status}`}
                className="inline-flex cursor-not-allowed items-center gap-2.5 rounded border border-[#2a2a2a] bg-[#111] px-6 py-3 text-sm font-semibold text-[#f5f5f5]/30"
              >
                <AppleIcon />
                iOS
              </button>
            </div>
          </div>
        </section>

        {/* ── Built for ── */}
        <section className="border-b border-[#1a1a1a] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
                Built for
              </p>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{`Who uses ${name}`}</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {audiences.map(({ title, description, Icon }) => (
                <div
                  key={title}
                  className="rounded border border-[#1e1e1e] bg-[#111] p-6 transition-colors hover:border-[#2a2a2a]"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-[#fbbf24]/10 text-[#fbbf24]">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-sm font-bold text-[#f5f5f5]">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#f5f5f5]/55">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features ── */}
        <section className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
                Features
              </p>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{features.title}</h2>
              {features.description && (
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[#f5f5f5]/55">
                  {features.description}
                </p>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.cards.map((feature) => (
                <div key={feature.title} className="rounded border border-[#1e1e1e] bg-[#111] p-5">
                  <div className="mb-3 h-0.5 w-8 rounded-full bg-[#fbbf24]" />
                  <h3 className="mb-2 text-sm font-semibold text-[#f5f5f5]">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-[#f5f5f5]/55">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="border-b border-[#1a1a1a] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
                How it works
              </p>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{workflow.title}</h2>
              {workflow.description && (
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#f5f5f5]/50">
                  {workflow.description}
                </p>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {workflow.steps.map(({ title, description }, index) => (
                <div
                  key={title}
                  className="flex gap-4 rounded border border-[#1e1e1e] bg-[#0f0f0f] p-5"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#fbbf24]/30 bg-[#fbbf24]/5 text-sm font-black text-[#fbbf24]">
                    {index + 1}
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-bold text-[#f5f5f5]">{title}</p>
                    <p className="text-sm leading-relaxed text-[#f5f5f5]/55">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {gallery && gallery.screenshots.length > 0 && (
          <section className="border-b border-[#1a1a1a] px-6 py-20">
            <div className="mx-auto max-w-6xl">
              <div className="mb-10">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
                  In action
                </p>
                <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                  {`See ${name} in action`}
                </h2>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[#f5f5f5]/55">
                  {gallery.description}
                </p>
              </div>
              <AppScreenshotGallery screenshots={gallery.screenshots} size={gallery.size} />
            </div>
          </section>
        )}

        {/* ── Privacy / Offline-first ── */}
        <section
          id={privacy.anchor}
          className={cn(
            "border-b border-[#1a1a1a] bg-[#0d0d0d] px-6 py-20",
            privacy.anchor && "scroll-mt-28",
          )}
        >
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
                  Privacy-first
                </p>
                <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{privacy.title}</h2>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#f5f5f5]/70">
                  {privacy.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-8">
                  <a
                    href={`${appPath}/privacy`}
                    className="inline-flex items-center gap-2 rounded border border-[#2a2a2a] px-5 py-2.5 text-sm font-semibold text-[#f5f5f5]/60 transition-colors hover:border-[#fbbf24]/40 hover:text-[#fbbf24]"
                  >
                    {`${privacy.linkLabel} →`}
                  </a>
                </div>
              </div>
              <ul className="space-y-3">
                {privacy.points.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fbbf24]/10 text-[#fbbf24]"
                      aria-hidden="true"
                    >
                      <CheckIcon />
                    </span>
                    <span className="text-sm leading-relaxed text-[#f5f5f5]/75">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Store readiness ── */}
        <section className="border-b border-[#1a1a1a] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
                Availability
              </p>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                {availability.title}
              </h2>
              {availability.description && (
                <p className="mt-3 max-w-xl text-base leading-relaxed text-[#f5f5f5]/55">
                  {availability.description}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="inline-flex cursor-not-allowed items-center gap-3 rounded border border-[#2a2a2a] bg-[#111] px-6 py-4 opacity-50">
                <AndroidIcon />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#f5f5f5]/50">
                    Planned for
                  </p>
                  <p className="text-sm font-bold text-[#f5f5f5]">Google Play</p>
                </div>
              </div>
              <div className="inline-flex cursor-not-allowed items-center gap-3 rounded border border-[#2a2a2a] bg-[#111] px-6 py-4 opacity-50">
                <AppleIcon />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#f5f5f5]/50">
                    Planned for the
                  </p>
                  <p className="text-sm font-bold text-[#f5f5f5]">App Store</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── App links ── */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
              App information
            </p>
            <nav aria-label={`${name} app information`} className="flex flex-wrap gap-4">
              {informationLinks.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="rounded border border-[#1e1e1e] bg-[#111] px-5 py-3 text-sm text-[#f5f5f5]/60 transition-colors hover:border-[#fbbf24]/40 hover:text-[#fbbf24]"
                >
                  {`${label} →`}
                </a>
              ))}
            </nav>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
