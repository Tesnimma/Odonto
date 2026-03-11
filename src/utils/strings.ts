export const getInitials = (firstName?: string, lastName?: string): string => {
  const first = firstName?.[0] ?? "";
  const last = lastName?.[0] ?? "";
  return `${first}${last}`.toUpperCase();
};

export const capitalize = (str?: string): string => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const truncate = (str: string | null | undefined, max: number) => {
  if (!str) return "";
  return str.length > max ? str.substring(0, max) + "..." : str;
};