const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

const parseDate = (value) => {
  if (value.toLowerCase() === "present") return new Date();
  if (/^\d{4}$/.test(value)) return new Date(Number(value), 11, 1);
  const [month, year] = value.split(" ");
  const m = MONTHS[month?.toLowerCase()];
  return m === undefined ? null : new Date(Number(year), m, 1);
};

/** "NOV 2025 - Present" -> total months, inclusive. */
export const monthsIn = (period) => {
  const [start, end] = period.split(" - ").map(parseDate);
  if (!start || !end) return 0;
  const months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1;
  return Math.max(months, 0);
};

export const formatMonths = (total, lang) => {
  const yrs = Math.floor(total / 12);
  const mos = total % 12;
  const en = lang === "en";
  const parts = [];
  if (yrs) parts.push(`${yrs} ${en ? (yrs > 1 ? "yrs" : "yr") : "ปี"}`);
  if (mos) parts.push(`${mos} ${en ? (mos > 1 ? "mos" : "mo") : "เดือน"}`);
  return parts.join(" ");
};

/** "NOV 2025 - Present" -> "Nov 2025 — Present" (localised "Present"). */
export const formatPeriod = (period, presentLabel) =>
  period
    .split(" - ")
    .map((part) => {
      if (part.toLowerCase() === "present") return presentLabel;
      return part.replace(/^([A-Z]{3})/, (s) => s[0] + s.slice(1).toLowerCase());
    })
    .join(" — ");
