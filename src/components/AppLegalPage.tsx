import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export const legalLinkClass = "text-[#fbbf24] underline underline-offset-4";
export const legalListClass = "ml-4 list-disc space-y-1";
export const legalProseClass = "text-sm leading-relaxed text-[#f5f5f5]/70";

const legalMetadataLinkClass = "text-[#fbbf24]/70 underline underline-offset-4";
const legalSupportLink = (
  <a href="mailto:support@endit.com.au" className={legalLinkClass}>
    support@endit.com.au
  </a>
);

const documentTitles = { privacy: "Privacy Policy", terms: "Terms of Use" };

type LegalPageProps = {
  app: { name: string; href: string };
  document: keyof typeof documentTitles;
  lastUpdated: ReactNode;
  showRelatedLinks?: boolean;
  children: ReactNode;
};

export function AppLegalPage({
  app,
  document,
  lastUpdated,
  showRelatedLinks,
  children,
}: LegalPageProps) {
  const documentUrl = `https://endit.com.au${app.href}/${document}`;
  const documentUrlLabel = document === "privacy" ? "Privacy Policy URL:" : "Terms URL:";
  const relatedDocument = document === "privacy" ? "terms" : "privacy";
  const revision =
    typeof lastUpdated === "string" ? (
      `Last updated: ${lastUpdated}`
    ) : (
      <>Last updated: {lastUpdated}</>
    );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <SiteHeader />
      <main className="mx-auto max-w-3xl page-gutters reading-space wrap-anywhere">
        <div className="mb-10 border-b border-[#1e1e1e] pb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
            Legal
          </p>
          <h1 className="text-4xl font-black tracking-tight">{documentTitles[document]}</h1>
          <div className="mt-4 space-y-0.5 text-sm text-[#f5f5f5]/55">
            <p>{app.name}</p>
            <p>Publisher: End iT</p>
            <p>ABN: 62 445 871 758</p>
            <p>
              Website:{" "}
              <a href="https://endit.com.au" className={legalMetadataLinkClass}>
                https://endit.com.au
              </a>
            </p>
            <p>
              {documentUrlLabel}{" "}
              <a href={documentUrl} className={legalMetadataLinkClass}>
                {documentUrl}
              </a>
            </p>
            <p>Support: {legalSupportLink}</p>
            <p>Postal address: PO Box 1188, South Perth WA 6151, Australia</p>
            <p>{revision}</p>
          </div>
        </div>

        <div className="space-y-10">{children}</div>

        {showRelatedLinks && (
          <nav
            aria-label={`${app.name} related links`}
            className="mt-10 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#1e1e1e] pt-6 text-sm"
          >
            <a className={legalLinkClass} href={`${app.href}/${relatedDocument}`}>
              {documentTitles[relatedDocument]}
            </a>
            <a className={legalLinkClass} href={`${app.href}/support`}>
              Support
            </a>
            <a className={legalLinkClass} href={app.href}>
              {app.name}
            </a>
          </nav>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-lg font-bold text-[#f5f5f5]">{title}</h2>
      <div className={`space-y-3 ${legalProseClass}`}>{children}</div>
    </section>
  );
}
