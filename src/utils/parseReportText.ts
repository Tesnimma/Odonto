export interface ReportSections {
  examination: string;
  findings: {
    high?: string;
    moderate?: string;
    informational?: string;
  };
  impression: string;
  recommendations: string[];
  disclaimer: string;
}

export const SECTION_KEYS = [
  "EXAMINATION TYPE",
  "CLINICAL FINDINGS",
  "IMPRESSION",
  "RECOMMENDATIONS",
  "DISCLAIMER",
] as const;

export function parseReportText(text: string): ReportSections {
  const result: ReportSections = {
    examination: "",
    findings: {},
    impression: "",
    recommendations: [],
    disclaimer: "",
  };

  if (!text) return result;

  const normalized = text.replace(/\r\n/g, "\n");
  const lines = normalized.split("\n");

  const sections: Record<string, string[]> = {};
  let current: string | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const heading = (SECTION_KEYS as readonly string[]).find(
      (key) => line.trim().toUpperCase() === key,
    );
    if (heading) {
      current = heading;
      sections[current] = [];
      continue;
    }
    if (current) {
      sections[current].push(line);
    }
  }

  const joinTrim = (arr?: string[]) =>
    (arr ?? []).join("\n").replace(/^\s+|\s+$/g, "");

  result.examination = joinTrim(sections["EXAMINATION TYPE"]);

  const findingsBody = joinTrim(sections["CLINICAL FINDINGS"]);
  if (findingsBody) {
    const highMatch = findingsBody.match(
      /a\)\s*HIGH SEVERITY\s*[—\-–:]\s*([\s\S]*?)(?=\n\s*b\)|\n\s*c\)|$)/i,
    );
    const modMatch = findingsBody.match(
      /b\)\s*MODERATE SEVERITY\s*[—\-–:]\s*([\s\S]*?)(?=\n\s*c\)|$)/i,
    );
    const infoMatch = findingsBody.match(
      /c\)\s*INFORMATIONAL\s*[—\-–:]\s*([\s\S]*?)$/i,
    );
    if (highMatch) result.findings.high = highMatch[1].trim();
    if (modMatch) result.findings.moderate = modMatch[1].trim();
    if (infoMatch) result.findings.informational = infoMatch[1].trim();
  }

  result.impression = joinTrim(sections["IMPRESSION"]);

  const recsBody = joinTrim(sections["RECOMMENDATIONS"]);
  if (recsBody) {
    result.recommendations = recsBody
      .split(/\n+/)
      .map((line) => line.replace(/^\s*\d+\.\s*/, "").trim())
      .filter(Boolean);
  }

  result.disclaimer = joinTrim(sections["DISCLAIMER"]);

  return result;
}

export function formatDateTime(iso: string, locale?: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString(locale || undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDate(iso?: string, locale?: string): string | undefined {
  if (!iso) return undefined;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString(locale || undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}
