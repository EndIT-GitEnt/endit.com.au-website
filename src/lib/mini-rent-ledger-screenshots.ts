const screenshotPath = "/assets/app/mini_rent_ledger/screenshots";

export const miniRentLedgerScreenshotSize = { width: 1080, height: 2340 };

export const miniRentLedgerScreenshots = [
  {
    src: `${screenshotPath}/overdue-rent.png`,
    alt: "Overdue rent list showing sample tenants, due dates and amounts owing",
    caption: "Overdue rent",
  },
  {
    src: `${screenshotPath}/rent-ledger.png`,
    alt: "Sample tenancy’s rent ledger showing rent periods and payment actions",
    caption: "Rent ledger",
  },
  {
    src: `${screenshotPath}/properties.png`,
    alt: "Sample property list showing standalone rooms and units",
    caption: "Properties",
  },
  {
    src: `${screenshotPath}/expenses.png`,
    alt: "Expense list showing sample costs, dates and property filters",
    caption: "Expenses",
  },
  {
    src: `${screenshotPath}/bond-history.png`,
    alt: "Sample bond record showing the expected amount, collection and remaining balance",
    caption: "Bond history",
  },
];
