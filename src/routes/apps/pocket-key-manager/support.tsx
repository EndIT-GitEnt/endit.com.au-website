import { createFileRoute } from "@tanstack/react-router";
import { AppSupportPage } from "../../../components/AppSupportPage";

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
    <AppSupportPage
      appName="Pocket Key Manager"
      contactWebsiteHref="https://endit.com.au"
      contactIntro={
        <>
          Pocket Key Manager is in development ahead of its first public release. For help with a
          development build, contact us by email.
        </>
      }
      requestIntro="To help us assist you as quickly as possible, please include the following in your email:"
      requestDetails={[
        {
          label: "App version",
          detail: (
            <>
              {" — shown under"} <strong>More → About &amp; Legal</strong> or in Support Diagnostics
            </>
          ),
        },
        {
          label: "Device type and operating system version",
          detail: (
            <>
              {" "}
              {"— for example: Samsung Galaxy S23 running Android 14, or iPhone 14 running iOS 17"}
            </>
          ),
        },
        {
          label: "A clear description of the issue",
          detail: <> {"— what you expected to happen, and what actually happened"}</>,
        },
        {
          label: "Steps to reproduce the problem",
          detail: ", if possible — the specific actions that lead to the issue",
        },
        {
          label: "Screenshots",
          detail: " — only if they do not expose sensitive operational data",
        },
      ]}
      diagnostics={
        <>
          To share an optional report, open <strong>More → Support Diagnostics</strong>
          {". The report is generated on your device and can include app and operating system " +
            "details, record counts and technical references for integrity findings. Review it before choosing "}
          <strong>Copy diagnostics</strong> and pasting it into your email.
        </>
      }
      privacyNote={
        <>
          <p>
            Please{" "}
            <strong className="text-[#f5f5f5]">
              do not send backup files or sensitive operational data
            </strong>{" "}
            from the app in your support email unless you are authorised to do so and have assessed
            the sensitivity of the information.
          </p>
          <p>
            Backup files may contain sensitive information about your key holders, keys, locks,
            bookings, and operational records. Sharing this data by email is rarely necessary for a
            support request.
          </p>
          <p>
            If you believe sharing a backup file is necessary for your support request, please
            discuss this with us by email first.
          </p>
        </>
      }
      recoveryIntro={
        <>
          Pocket Key Manager stores its working data on your device. End iT does not operate a
          backup service or have remote access to your database or backups.
        </>
      }
      recoveryTopics={[
        {
          title: "Manual backup files",
          children: (
            <>
              <p>
                Open <strong>More → Backup &amp; Restore</strong> and select{" "}
                <strong>Full Backup</strong>. Choose where to save the JSON file. Keep a secure copy
                you can reach if you lose or replace your device. A local file location works
                offline, even with phone backup turned off.
              </p>
              <p className="mt-3">
                To restore, select <strong>Import from File</strong>, choose a compatible file and
                review the preview before confirming. A Full Backup restore replaces the current
                key-management data on the device. Supported older Keys &amp; Locks files can be
                merged into the current workspace.
              </p>
            </>
          ),
        },
        {
          title: "Phone-managed recovery",
          children: (
            <>
              <p>
                For the first release, eligible app data can be included in Android system cloud
                backup on Android 12 or later and in iCloud Backup on iOS when you enable backup in
                your phone settings. Your phone's backup service controls the account, timing and
                recovery. Recovery depends on a usable backup from that service.
              </p>
              <p className="mt-3">
                Use a manual Full Backup when phone backup is unavailable, including on Android
                7–11. Direct Android device transfer and transfer between Android and iOS are
                outside this phone-managed backup policy.
              </p>
            </>
          ),
        },
        {
          title: "Optional Google Drive backup and recovery",
          children: (
            <>
              <p>
                When Google Drive backup is available on your Android build, open{" "}
                <strong>More → Backup &amp; Restore</strong>. Choose the Google account and turn on
                Drive backup. A Full Backup can include operational records and signatures. The app
                uploads while it is open. Drive backup and recovery support Full Backups up to 64
                MiB. Use a manual Full Backup file for larger backups.
              </p>
              <p className="mt-3">
                On a replacement Android device, start Drive recovery during setup or in{" "}
                <strong>Backup &amp; Restore</strong>. Use the same Google account, select a backup
                and review the preview before confirming. Drive uploads stay off after recovery
                until you turn them on.
              </p>
              <p className="mt-3">
                Turning off uploads or using Reset App keeps existing Drive copies. To remove them,
                turn off uploads where enabled and sign in to the same account in Google Drive on
                the web. Open <strong>Settings → Manage apps</strong>, find Pocket Key Manager and
                choose <strong>Options → Delete hidden app data</strong>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
