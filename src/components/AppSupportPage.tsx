import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

const supportEmail = "support@endit.com.au";
const supportAddress = `mailto:${supportEmail}`;
const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbbf24]";
export const supportLinkClass = `text-[#fbbf24] underline underline-offset-4 hover:text-[#f59e0b] ${focusClass}`;

type AppSupportPageProps = {
  appName: string;
  contactWebsiteHref: string;
  contactIntro: ReactNode;
  requestIntro: ReactNode;
  requestDetails: readonly { label: string; detail: ReactNode }[];
  diagnostics: ReactNode;
  privacyNote: ReactNode;
  recoveryIntro: ReactNode;
  recoveryTopics: readonly { title: string; children: ReactNode }[];
};

export function AppSupportPage({
  appName,
  contactWebsiteHref,
  contactIntro,
  requestIntro,
  requestDetails,
  diagnostics,
  privacyNote,
  recoveryIntro,
  recoveryTopics,
}: AppSupportPageProps) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <header className="mb-10 border-b border-[#1e1e1e] pb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
            End iT
          </p>
          <h1 className="text-4xl font-black tracking-tight">Support</h1>
          <p className="mt-3 text-base text-[#f5f5f5]/75">{appName}</p>
        </header>

        <div className="space-y-12 text-base leading-relaxed text-[#f5f5f5]/75 [&_strong]:text-[#f5f5f5]">
          <SupportSection title="How to Get Support">
            <p className="mb-6">{contactIntro}</p>
            <a
              href={supportAddress}
              className={`inline-flex min-h-11 max-w-full items-center rounded border border-[#fbbf24] bg-[#fbbf24] px-7 py-3 text-sm font-semibold text-[#0a0a0a] transition-colors hover:bg-[#f59e0b] ${focusClass}`}
            >
              <span className="[overflow-wrap:anywhere]">{supportEmail}</span>
            </a>
          </SupportSection>

          <SupportSection title="What to Include in Your Support Request">
            <p className="mb-4">{requestIntro}</p>
            <ol className="list-decimal space-y-3 pl-6">
              <li>
                <strong>App name</strong> — {appName}
              </li>
              {requestDetails.map(({ label, detail }) => (
                <li key={label}>
                  <strong>{label}</strong>
                  {detail}
                </li>
              ))}
            </ol>
            <p className="mt-4">{diagnostics}</p>
          </SupportSection>

          <section className="rounded border border-[#2a2a2a] bg-[#111] p-6">
            <h2 className="mb-3 text-base font-bold text-[#fbbf24]">
              Privacy Note — Backup Files and Sensitive Data
            </h2>
            <div className="space-y-3">{privacyNote}</div>
          </section>

          <SupportSection title="Data Recovery">
            <div className="space-y-4">
              <p>{recoveryIntro}</p>
              {recoveryTopics.map(({ title, children }) => (
                <div key={title}>
                  <h3 className="mb-2 font-bold text-[#f5f5f5]">{title}</h3>
                  <div className="space-y-3">{children}</div>
                </div>
              ))}
            </div>
          </SupportSection>

          <SupportSection title="Contact">
            <address className="rounded border border-[#1e1e1e] bg-[#111] p-5 not-italic">
              <p className="font-semibold text-[#f5f5f5]">End iT</p>
              <p className="mt-2 text-sm">
                <a href={supportAddress} className={supportLinkClass}>
                  {supportEmail}
                </a>
              </p>
              <p className="mt-1 text-sm">PO Box 1188, South Perth WA 6151, Australia</p>
              <p className="mt-1 text-sm">
                <a
                  href={contactWebsiteHref}
                  className={`underline underline-offset-4 hover:text-[#fbbf24] ${focusClass}`}
                >
                  https://endit.com.au
                </a>
              </p>
            </address>
          </SupportSection>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function SupportSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-[#f5f5f5]">{title}</h2>
      {children}
    </section>
  );
}
