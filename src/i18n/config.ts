export const intlTimeZone = "Africa/Casablanca";

export const intlFormats = {
  dateTime: {
    short: { day: "numeric", month: "short", year: "numeric" },
  },
  number: {
    percent: { style: "percent", maximumFractionDigits: 0 },
  },
} as const;

export const intlReferenceDate = new Date(0);
