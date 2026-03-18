export function encodeString(value: string | undefined | null): string | undefined {
  if (!value) return undefined;
  return encodeURIComponent(value.trim());
}