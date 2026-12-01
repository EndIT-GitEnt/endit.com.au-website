import { createFileRoute } from "@tanstack/react-router";
import { Building2, House, KeyRound, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppOverviewPage } from "../../../components/AppOverviewPage";
import { miniRentLedger } from "../../../lib/mini-rent-ledger";

const title = `${miniRentLedger.name} — End iT`;
const canonicalUrl = `https://endit.com.au${miniRentLedger.href}`;
const sharingImage = `https://endit.com.au${miniRentLedger.sharingImage}`;
const sharingImageAlt = "Mini Rent Ledger branding with a silver house and orange ledger on navy";
const previewVideoId = "wsINtW__nAo";

export const Route = createFileRoute("/apps/mini-rent-ledger/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: miniRentLedger.description },
      { property: "og:title", content: title },
      { property: "og:description", content: miniRentLedger.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: sharingImage },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: sharingImageAlt },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: miniRentLedger.description },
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
      features={{ title: "Rent, bonds and expenses in one ledger", cards: features }}
      workflow={{ title: "From setting up a tenancy to tracking rent", steps }}
      demoVideo={<MiniRentLedgerVideo />}
      privacy={{
        title: "Local records and backup options",
        paragraphs: [
          "Your device’s backup service may include rental and contact information, depending on your settings and the provider’s limits. You choose where to save manual backup files. End iT does not receive your device backups or keep a server copy for recovery. A separate automatic cloud backup feature in the app is still in development.",
        ],
        points: privacyPoints,
        linkLabel: "Read the Privacy Policy",
        anchor: "privacy-overview",
      }}
      availability={{
        title: "Coming soon on Android and iOS",
        status: "coming soon",
      }}
      includeAllAppsLink
    />
  );
}

function MiniRentLedgerVideo() {
  const [showPlayer, setShowPlayer] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (showPlayer) playerRef.current?.focus();
  }, [showPlayer]);

  return (
    <div className="max-w-3xl">
      <div className="relative aspect-video min-h-[200px] w-full overflow-hidden rounded-lg bg-[#081929] ring-1 ring-[#2a2a2a]">
        {showPlayer ? (
          <iframe
            ref={playerRef}
            src={`https://www.youtube-nocookie.com/embed/${previewVideoId}?autoplay=1&playsinline=1`}
            title="Mini Rent Ledger Android preview"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowPlayer(true)}
            className="group absolute inset-0 flex size-full cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#fbbf24]"
          >
            <img
              src={miniRentLedger.sharingImage}
              alt=""
              width={1200}
              height={630}
              loading="lazy"
              className="absolute inset-0 size-full object-contain opacity-70"
            />
            <span className="relative inline-flex items-center gap-2 rounded-full bg-[#fbbf24] px-4 py-2.5 text-sm font-bold text-[#0a0a0a] transition-colors group-hover:bg-[#fcd34d]">
              <Play size={16} aria-hidden="true" />
              Play preview
            </span>
          </button>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <p className="text-[#f5f5f5]/60">30-second Android preview</p>
        <a
          href={`https://www.youtube.com/watch?v=${previewVideoId}`}
          className="font-semibold text-[#fbbf24] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbbf24]"
        >
          Watch on YouTube
        </a>
      </div>
    </div>
  );
}
