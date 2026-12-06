import { createFileRoute } from "@tanstack/react-router";
import { AppSupportPage, supportLinkClass } from "../../../components/AppSupportPage";

const title = "Support — Mini Rent Ledger — End iT";
const description =
  "Get help with Mini Rent Ledger, including device backups, manual backup files and data recovery.";
const canonicalUrl = "https://endit.com.au/apps/mini-rent-ledger/support";

export const Route = createFileRoute("/apps/mini-rent-ledger/support")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  }),
  component: MiniRentLedgerSupportPage,
});

function MiniRentLedgerSupportPage() {
  return (
    <AppSupportPage
      appName="Mini Rent Ledger"
      contactWebsiteHref="/"
      contactIntro={
        <>
          For help with Mini Rent Ledger, contact End iT by email. For release availability, see the{" "}
          <a href="/apps/mini-rent-ledger" className={supportLinkClass}>
            Mini Rent Ledger app page
          </a>
          .
        </>
      }
      requestIntro="Include the following details in your email so we can understand the issue."
      requestDetails={[
        {
          label: "App version and build",
          detail: " — shown in Support Diagnostics, if available.",
        },
        {
          label: "Device and operating system",
          detail: " — include the model and its Android or iOS version.",
        },
        {
          label: "What happened",
          detail: " — describe what you expected and what happened instead.",
        },
        {
          label: "Steps to reproduce the issue",
          detail: " — list the actions that led to it, if you know them.",
        },
        {
          label: "Screenshots",
          detail: " — share only if helpful and after removing private information.",
        },
      ]}
      diagnostics={
        <>
          To include an optional diagnostics report, open{" "}
          <strong>More → Support Diagnostics</strong>. Review the local preview, choose{" "}
          <strong>Copy diagnostics</strong>, then paste the report into your email. The report
          includes the app version, build, record counts and technical details about any integrity
          issues. It omits names, contact details, addresses, amounts and notes.
        </>
      }
      privacyNote={
        <>
          <p>
            Keep tenant details, property addresses, payment information, backup files and
            original-ledger archives out of your support email. Both file types can contain readable
            rental and contact information.
          </p>
          <p>
            If you think a file is needed, describe the issue by email first. See the{" "}
            <a href="/apps/mini-rent-ledger/privacy" className={supportLinkClass}>
              Privacy Policy
            </a>{" "}
            for how long we keep support information. Email support if you want us to delete
            information you sent sooner.
          </p>
        </>
      }
      recoveryIntro={
        <>
          Mini Rent Ledger works offline and stores your working ledger on your device. End iT does
          not receive device backups and cannot recover your ledger. Keep manual backups in a secure
          location you can reach if you lose or replace your device.
        </>
      }
      recoveryTopics={[
        {
          title: "Can my device back up or transfer the ledger?",
          children: (
            <p>
              Eligible device backups may include rental and contact information. Check your
              device’s backup settings and provider limits. The{" "}
              <a href="/apps/mini-rent-ledger/privacy" className={supportLinkClass}>
                Privacy Policy
              </a>{" "}
              explains which Android and iOS backup and transfer options can include the ledger.
              Android determines when scheduled device backups run and what data is eligible.
            </p>
          ),
        },
        {
          title: "How does recovery from a device backup work?",
          children: (
            <p>
              Follow the operating system’s setup or recovery prompts when offered. Android can
              restore an eligible ledger when you install Mini Rent Ledger, before you first open
              the app.
            </p>
          ),
        },
        {
          title: "How do I create a backup?",
          children: (
            <>
              <p>
                Open <strong>More → Settings → Ledger backup</strong> and choose{" "}
                <strong>Create backup</strong>. The <code>.mrlbackup</code> file contains readable
                rental and contact information. Choose a local location to save it offline. On
                Android, you can also choose a provider such as Google Drive if it appears in the
                system file picker. The provider controls whether the file is available offline.
              </p>
              <p className="mt-3">
                On Android, if you see <strong>Share backup</strong> under Ledger backup, you can
                send a copy to an app such as Google Drive through the system share picker. Mini
                Rent Ledger confirms the handoff. Check the receiving app to confirm any upload.
              </p>
            </>
          ),
        },
        {
          title: "How do I restore a backup?",
          children: (
            <>
              <p>
                Choose <strong>Restore backup</strong> in Ledger backup or during setup and use the
                file picker to open a compatible <code>.mrlbackup</code> file from the location
                where you saved it. A local file works offline. The app validates the file and shows
                a preview. Restoring replaces the whole ledger. For a healthy existing ledger, the
                app requires you to save a backup copy and confirm the replacement.
              </p>
              <p className="mt-3">
                If the app offers <strong>Recover damaged ledger</strong>, choose a valid{" "}
                <code>.mrlbackup</code> file, save the original ledger archive somewhere private,
                then confirm replacement. The <code>.tar</code> archive preserves the original
                database for separate recovery. Only <code>.mrlbackup</code> files can be restored
                through the app.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
