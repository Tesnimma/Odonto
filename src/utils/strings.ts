export const getInitials = (firstName?: string, lastName?: string): string => {
  const first = firstName?.[0] ?? "";
  const last = lastName?.[0] ?? "";
  return `${first}${last}`.toUpperCase();
};

export const getDisplayName = (
  firstName?: string,
  lastName?: string,
  role?: string,
): string => {
  const fullName = `${firstName ?? ""} ${lastName ?? ""}`.trim();

  if (!fullName) {
    return "";
  }

  return role === "assistant" ? fullName : `Dr. ${fullName}`;
};

export const capitalize = (str?: string): string => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const toTitleCase = (str?: string): string => {
  if (!str) return "";

  return str
    .trim()
    .split(/\s+/)
    .map((word) => capitalize(word))
    .join(" ");
};

export const truncate = (str: string | null | undefined, max: number) => {
  if (!str) return "";
  return str.length > max ? str.substring(0, max) + "..." : str;
};

export const decodeNotes = (str: string | null | undefined): string => {
  if (!str) return "";
  try {
    return decodeURIComponent(str);
  } catch {
    return str;
  }
};

export const LOCALE_MAP: Record<string, string> = {
  en: "en-US",
  fr: "fr-FR",
};

export function getLocale(language: string): string {
  return LOCALE_MAP[language] ?? language;
}
