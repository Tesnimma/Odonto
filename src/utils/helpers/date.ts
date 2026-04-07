export function getAgeFromDateOfBirth(
  dateOfBirth?: string | null,
): number | null {
  if (!dateOfBirth) return null;

  return Math.floor(
    (Date.now() - new Date(dateOfBirth).getTime()) /
      (1000 * 60 * 60 * 24 * 365.25),
  );
}
