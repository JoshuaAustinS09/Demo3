export const SYSTEM_DEFAULTS = {
  CURRENCY: "IDR",
  LOCALE: "id-ID",
  DATE_FORMAT: "DD MMM YYYY",
  TIMEZONE: "Asia/Jakarta",
  DEFAULT_REPORT_PERIOD: "this_month",
  THEME: "light",
} as const;

export const NAV_ITEMS = [
  { label: "Dashboard", path: "/" },
  { label: "Transactions", path: "/transactions" },
  { label: "Reports", path: "/reports" },
  { label: "Categories", path: "/categories" },
  { label: "Settings", path: "/settings" },
] as const;
