import { createFileRoute } from "@tanstack/react-router";
import { AppOverviewPage } from "../../../components/AppOverviewPage";
import {
  BriefcaseIcon,
  BuildingIcon,
  HomeIcon,
  ShieldIcon,
  UsersIcon,
  WrenchIcon,
} from "../../../components/PocketKeyManagerAudienceIcons";
import {
  pocketKeyManagerScreenshots,
  screenshotSize,
} from "../../../lib/pocket-key-manager-screenshots";

const appPath = "/apps/pocket-key-manager";
const title = "Pocket Key Manager — Offline Physical Key Tracking";
const description =
  "Track physical key copies, bookings, checkouts and returns offline. Pocket Key Manager is in development for Android and iOS.";
const canonicalUrl = `https://endit.com.au${appPath}`;
const sharingImage =
  "https://endit.com.au/assets/app/pocket_key_manager/web/pkm-social-share-1200x630.jpg";
const sharingImageAlt = "Pocket Key Manager branding with a silver shield and orange key on navy";

export const Route = createFileRoute("/apps/pocket-key-manager/")({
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
  component: PKMPage,
});

const audiences = [
  {
    title: "Property managers",
    description:
      "Track key copies across multiple properties and tenants. Know exactly who holds what key, and when.",
    Icon: BuildingIcon,
  },
  {
    title: "Landlords",
    description: "Manage master keys, spare copies, and access records for your rental properties.",
    Icon: HomeIcon,
  },
  {
    title: "Workplaces",
    description:
      "Control access to offices, server rooms, storage areas, and shared spaces with a clear audit trail.",
    Icon: BriefcaseIcon,
  },
  {
    title: "Facilities teams",
    description:
      "Maintain full visibility over locks, key copies, and who holds access across your facilities.",
    Icon: WrenchIcon,
  },
  {
    title: "Mining and industrial sites",
    description:
      "Manage physical key control in remote or low-connectivity environments where offline operation is essential.",
    Icon: ShieldIcon,
  },
  {
    title: "Organisations managing shared keys",
    description:
      "Any team that needs to track, check out, and recover physical keys in a structured, accountable way.",
    Icon: UsersIcon,
  },
];

const features = [
  {
    title: "Physical key copy tracking",
    description:
      "Track individual physical key copies with unique identifiers, current status, and history.",
  },
  {
    title: "Locks and access profiles",
    description: "Define key profiles and document which locks each key accesses across your site.",
  },
  {
    title: "Key holders",
    description: "Manage people and key holders, including assigned keys and access patterns.",
  },
  {
    title: "Bookings",
    description: "Reserve specific key copies for planned access or shift-based operations.",
  },
  {
    title: "Checkout and return workflows",
    description:
      "Record when keys are checked out and returned, building a clear operational audit trail.",
  },
  {
    title: "Lost, damaged, recovered and retired key states",
    description: "Track lost, damaged, recovered, and retired keys through their full lifecycle.",
  },
  {
    title: "Audit logs",
    description: "Review a local history of checkouts, returns and other key changes.",
  },
  {
    title: "Manual backup and restore",
    description:
      "Save a Full Backup to a location you choose and restore from a compatible file offline.",
  },
];

const steps = [
  {
    title: "Create keys",
    description: "Add your key copies, profiles, and locks.",
  },
  {
    title: "Assign access",
    description: "Define which keys open which locks, and set up key holders.",
  },
  {
    title: "Book keys",
    description: "Reserve key copies for planned access or shifts.",
  },
  {
    title: "Check out keys",
    description: "Record a checkout to track who has each copy.",
  },
  {
    title: "Return keys",
    description: "Log returns and maintain a clear custody record.",
  },
  {
    title: "Review audit history",
    description: "Review the full audit log of all key events at any time.",
  },
];

const privacyPoints = [
  "No End iT backend server",
  "Operational data stored locally on your device",
  "No analytics or performance tracking",
  "No advertising or ad networks",
  "No third-party tracking SDKs",
  "No End iT backup or sync service",
  "No app accounts or user registration",
  "Manual Full Backup works offline",
];

function PKMPage() {
  return (
    <AppOverviewPage
      name="Pocket Key Manager"
      appPath={appPath}
      icon="/assets/app/pocket_key_manager/web/icon-192.png"
      description="Offline physical key management for properties, workplaces and organisations."
      privacyNotice="Offline-first. No End iT backend. Your operational data stays under your control."
      audiences={audiences}
      features={{
        title: "Full key-control lifecycle",
        description:
          "Everything you need to track physical keys from creation through to retirement.",
        cards: features,
      }}
      workflow={{
        title: "Simple, structured key management",
        description:
          "Create keys → assign access → book keys → check out keys → return keys → review audit history",
        steps,
      }}
      gallery={{
        screenshots: pocketKeyManagerScreenshots,
        size: screenshotSize,
      }}
      video={{
        youtubeId: "sauOxhaiyBU",
        poster: "/assets/app/pocket_key_manager/web/pkm-walkthrough-poster.jpg",
        title: "Pocket Key Manager Android walkthrough",
        description: "30-second Android walkthrough",
      }}
      privacy={{
        title: "Offline-first. No End iT backend. Your operational data stays under your control.",
        paragraphs: [
          "End iT does not operate a backend server for Pocket Key Manager.",
          "Operational app data is stored locally on the user's device.",
          "End iT does not collect, receive, access, sell, analyse, track, or transmit operational app data.",
          "Access to the app relies on your device’s screen lock and other access controls.",
          "For the first release, eligible app data may be included in your phone’s enabled cloud backup. On Android 12 and later, Pocket Key Manager data is eligible only when Android’s backup service can use its built-in end-to-end encryption. iOS uses iCloud Backup. Full Backup and Import from File work offline with local files, even when cloud backup is unavailable.",
        ],
        points: privacyPoints,
      }}
      availability={{
        title: "In development for Android and iOS",
        description: "Pocket Key Manager has yet to be released on Google Play or the App Store.",
        status: "in development",
      }}
    />
  );
}
