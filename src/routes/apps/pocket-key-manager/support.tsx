import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "../../../components/SiteHeader";
import { SiteFooter } from "../../../components/SiteFooter";

export const Route = createFileRoute("/apps/pocket-key-manager/support")({
  head: () => ({
    meta: [
      { title: "Support — Pocket Key Manager — End iT" },
      {
        name: "description",
        content:
          "Get support for Pocket Key Manager by End iT. Contact support@endit.com.au for help with the app.",
      },
      {
        property: "og:title",
        content: "Support — Pocket Key Manager — End iT",
      },
      {
        property: "og:description",
        content: "Get support for Pocket Key Manager by End iT.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://endit.com.au/apps/pocket-key-manager/support",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://endit.com.au/apps/pocket-key-manager/support",
      },
    ],
  }),
  component: PKMSupportPage,
});

function PKMSupportPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5]">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="mb-10 border-b border-[#1e1e1e] pb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#fbbf24]">
            End iT
          </p>
          <h1 className="text-4xl font-black tracking-tight">Support</h1>
          <p className="mt-3 text-base text-[#f5f5f5]/60">Pocket Key Manager</p>
        </div>

        <div className="space-y-12">
          {/* Contact */}
          <section>
            <h2 className="mb-4 text-xl font-bold text-[#f5f5f5]">How to Get Support</h2>
            <p className="mb-6 text-sm leading-relaxed text-[#f5f5f5]/70">
              Pocket Key Manager is in development ahead of its first public release. For help with
              a development build, contact us by email.
            </p>
            <a
              href="mailto:support@endit.com.au"
              className="inline-flex items-center gap-2 rounded border border-[#fbbf24] bg-[#fbbf24] px-7 py-3 text-sm font-semibold text-[#0a0a0a] transition-colors hover:bg-[#f59e0b]"
            >
              support@endit.com.au
            </a>
          </section>

          {/* What to include */}
          <section>
            <h2 className="mb-4 text-xl font-bold text-[#f5f5f5]">
              What to Include in Your Support Request
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-[#f5f5f5]/70">
              To help us assist you as quickly as possible, please include the following in your
              email:
            </p>
            <ol className="ml-4 list-decimal space-y-3 text-sm leading-relaxed text-[#f5f5f5]/70">
              <li>
                <span className="font-semibold text-[#f5f5f5]">App name</span> — Pocket Key Manager
              </li>
              <li>
                <span className="font-semibold text-[#f5f5f5]">App version</span> — shown under{" "}
                <strong>More → About &amp; Legal</strong> or in Support Diagnostics
              </li>
              <li>
                <span className="font-semibold text-[#f5f5f5]">
                  Device type and operating system version
                </span>{" "}
                — for example: Samsung Galaxy S23 running Android 14, or iPhone 14 running iOS 17
              </li>
              <li>
                <span className="font-semibold text-[#f5f5f5]">
                  A clear description of the issue
                </span>{" "}
                — what you expected to happen, and what actually happened
              </li>
              <li>
                <span className="font-semibold text-[#f5f5f5]">Steps to reproduce the problem</span>
                , if possible — the specific actions that lead to the issue
              </li>
              <li>
                <span className="font-semibold text-[#f5f5f5]">Screenshots</span> — only if they do
                not expose sensitive operational data
              </li>
            </ol>
            <p className="mt-4 text-sm leading-relaxed text-[#f5f5f5]/70">
              To share an optional report, open <strong>More → Support Diagnostics</strong>. The
              report is generated on your device and can include app and operating system details,
              record counts and technical references for integrity findings. Review it before
              choosing <strong>Copy diagnostics</strong> and pasting it into your email.
            </p>
          </section>

          {/* Privacy note */}
          <section className="rounded border border-[#2a2a2a] bg-[#111] p-6">
            <h2 className="mb-3 text-base font-bold text-[#fbbf24]">
              Privacy Note — Backup Files and Sensitive Data
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-[#f5f5f5]/70">
              <p>
                Please{" "}
                <strong className="text-[#f5f5f5]">
                  do not send backup files or sensitive operational data
                </strong>{" "}
                from the app in your support email unless you are authorised to do so and have
                assessed the sensitivity of the information.
              </p>
              <p>
                Backup files may contain sensitive information about your key holders, keys, locks,
                bookings, and operational records. Sharing this data by email is rarely necessary
                for a support request.
              </p>
              <p>
                If you believe sharing a backup file is necessary for your support request, please
                discuss this with us by email first.
              </p>
            </div>
          </section>

          {/* Data recovery */}
          <section>
            <h2 className="mb-4 text-xl font-bold text-[#f5f5f5]">Data Recovery</h2>
            <div className="space-y-3 text-sm leading-relaxed text-[#f5f5f5]/70">
              <p>
                Pocket Key Manager stores its working data on your device. End iT does not operate a
                backup service or have remote access to your database or backups.
              </p>
              <div>
                <h3 className="mb-2 text-sm font-bold text-[#f5f5f5]">Manual backup files</h3>
                <p>
                  Open <strong>More → Backup &amp; Restore</strong> and select{" "}
                  <strong>Full Backup</strong>. Choose where to save the JSON file. Keep a secure
                  copy you can reach if you lose or replace your device. A local file location works
                  offline, even with phone backup turned off.
                </p>
                <p className="mt-3">
                  To restore, select <strong>Import from File</strong>, choose a compatible file and
                  review the preview before confirming. A Full Backup restore replaces the current
                  key-management data on the device. Supported older Keys &amp; Locks files can be
                  merged into the current workspace.
                </p>
              </div>
              <div>
                <h3 className="mb-2 text-sm font-bold text-[#f5f5f5]">Phone-managed recovery</h3>
                <p>
                  For the first release, eligible app data can be included in Android system cloud
                  backup on Android 12 or later and in iCloud Backup on iOS when you enable backup
                  in your phone settings. Your phone's backup service controls the account, timing
                  and recovery. Recovery depends on a usable backup from that service.
                </p>
                <p className="mt-3">
                  Use a manual Full Backup on Android 7–11 or when phone backup is unavailable.
                  Direct Android device transfer and transfer between Android and iOS are outside
                  this phone-managed backup policy.
                </p>
              </div>
            </div>
          </section>

          {/* Contact card */}
          <section>
            <h2 className="mb-4 text-xl font-bold text-[#f5f5f5]">Contact</h2>
            <div className="rounded border border-[#1e1e1e] bg-[#111] p-5">
              <p className="font-semibold text-[#f5f5f5]">End iT</p>
              <p className="mt-2 text-sm text-[#f5f5f5]/70">
                <a
                  href="mailto:support@endit.com.au"
                  className="text-[#fbbf24] underline underline-offset-4 hover:text-[#f59e0b]"
                >
                  support@endit.com.au
                </a>
              </p>
              <p className="mt-1 text-sm text-[#f5f5f5]/55">
                PO Box 1188, South Perth WA 6151, Australia
              </p>
              <p className="mt-1 text-sm text-[#f5f5f5]/55">
                <a
                  href="https://endit.com.au"
                  className="underline underline-offset-4 hover:text-[#fbbf24]"
                >
                  https://endit.com.au
                </a>
              </p>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
