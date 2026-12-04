import { createFileRoute } from "@tanstack/react-router";
import { Building2, House, KeyRound } from "lucide-react";
import { AppOverviewPage } from "../../../components/AppOverviewPage";
import { miniRentLedger } from "../../../lib/mini-rent-ledger";
import {
  miniRentLedgerScreenshots,
  miniRentLedgerScreenshotSize,
} from "../../../lib/mini-rent-ledger-screenshots";

const title = `${miniRentLedger.name} — Offline Rent Tracking for Landlords`;
const description =
  "Track rent receipts, bonds and expenses offline for your rental properties, rooms and units. Coming soon for Android and iOS.";
const canonicalUrl = `https://endit.com.au${miniRentLedger.href}`;
const sharingImage = `https://endit.com.au${miniRentLedger.sharingImage}`;
const sharingImageAlt = "Mini Rent Ledger branding with a silver house and orange ledger on navy";
const previewVideoId = "wsINtW__nAo";

export const Route = createFileRoute("/apps/mini-rent-ledger/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: sharingImage },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: sharingImageAlt },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: sharingImage },
      { name: "twitter:image:alt", content: sharingImageAlt },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  }),
  component: MiniRentLedgerPage,
});

const audiences = [
  {
    title: "Small landlords",
    description: "Keep rent, bonds and expenses organised for your rental properties.",
    Icon: House,
  },
  {
    title: "Room rentals",
    description: "Keep each room’s rental details and tenancies together.",
    Icon: KeyRound,
  },
  {
    title: "Small property portfolios",
    description: "Keep records for all your rentals in one ledger.",
    Icon: Building2,
  },
];

const features = [
  {
    title: "Properties, rooms and units",
    description: "Each room or unit is a standalone property record with its own name and address.",
  },
  {
    title: "Tenants and tenancies",
    description: "Keep tenant contacts and the details of each rental arrangement.",
  },
  {
    title: "Expected rent",
    description: "Generate rent periods from the tenancy's rent schedule.",
  },
  {
    title: "Rent receipts",
    description: "Record rent received against tenancy periods.",
  },
  {
    title: "Bond collections",
    description: "Track expected bonds and the amounts collected.",
  },
  {
    title: "Expenses",
    description: "Record and review expenses for your rentals.",
  },
  {
    title: "Receipt corrections",
    description: "Correct recorded rent and bond payments when needed.",
  },
  {
    title: "Backup and restore",
    description: "Create and restore a ledger backup file on Android and iOS.",
  },
];

const steps = [
  {
    title: "Add your rentals",
    description:
      "Use Add Property for each rental. Choose Room or Unit as the property type when needed.",
  },
  { title: "Start a tenancy", description: "Add a tenant and enter the rental arrangement." },
  {
    title: "Generate rent periods",
    description: "Use the tenancy's rent schedule to record expected rent.",
  },
  { title: "Record receipts", description: "Enter rent and bond payments as you receive them." },
  { title: "Track expenses", description: "Keep a record of expenses related to your rentals." },
  { title: "Back up the ledger", description: "Save a backup file in a location you choose." },
];

const privacyPoints = [
  "Works offline",
  "Eligible device backups may include the ledger",
  "No End iT backend or app accounts",
  "No app-managed cloud sync or advertising",
  "Manual backup files are controlled by you",
];

function MiniRentLedgerPage() {
  return (
    <AppOverviewPage
      name={miniRentLedger.name}
      appPath={miniRentLedger.href}
      icon={miniRentLedger.icon}
      description={miniRentLedger.description}
      privacyNotice="Works offline and stores your working ledger on your device. Eligible device backups may include a copy of the ledger."
      audiences={audiences}
      features={{
        title: "Rent, bonds and expenses in one ledger",
        description: "Review what’s due, what’s been paid and how much is still owing.",
        cards: features,
      }}
      workflow={{
        title: "From setting up a tenancy to tracking rent",
        description:
          "Add rentals → start a tenancy → generate rent periods → record receipts → track expenses → back up the ledger",
        steps,
      }}
      gallery={{ screenshots: miniRentLedgerScreenshots, size: miniRentLedgerScreenshotSize }}
      video={{
        youtubeId: previewVideoId,
        poster: miniRentLedger.sharingImage,
        title: "Mini Rent Ledger Android preview",
        description: "30-second Android preview",
      }}
      privacy={{
        title: "Local records and backup options",
        paragraphs: [
          "Create a .mrlbackup file in Settings and restore it in Settings or during setup. Use a local file for offline backup and recovery, or choose a provider such as Google Drive if the Android file picker offers it. If Share backup appears in Settings on Android, you can also send a copy through the system share picker.",
          "Your device’s backup service can also save rental and contact information, depending on your settings and the provider’s limits. Android controls when it backs up and restores eligible data. End iT does not receive these backups or keep a server copy for recovery.",
        ],
        points: privacyPoints,
      }}
      availability={{
        title: "Coming soon on Android and iOS",
        description: "Mini Rent Ledger has yet to be released on Google Play or the App Store.",
        status: "coming soon",
      }}
    />
  );
}
