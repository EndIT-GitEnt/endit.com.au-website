const screenshotPath = "/assets/app/pocket_key_manager/screenshots";

export const screenshotSize = { width: 1080, height: 2340 };

export const pocketKeyManagerScreenshots = [
  {
    src: `${screenshotPath}/dashboard.png`,
    alt: "Pocket Key Manager dashboard showing key counts, overdue returns and quick actions",
    caption: "Dashboard",
  },
  {
    src: `${screenshotPath}/keys.png`,
    alt: "Keys screen showing the key profiles list and tabs for Copies and Sets",
    caption: "Key profiles",
  },
  {
    src: `${screenshotPath}/booking.png`,
    alt: "Booking details showing the schedule, key holder and reserved keys",
    caption: "Booking details",
  },
  {
    src: `${screenshotPath}/lost-and-damaged.png`,
    alt: "Lost & Damaged Keys screen showing affected key copies and status filters",
    caption: "Lost & damaged keys",
  },
  {
    src: `${screenshotPath}/backup-and-restore.png`,
    alt: "Backup & Restore screen showing Full Backup and Import from File",
    caption: "Backup & restore",
  },
];
