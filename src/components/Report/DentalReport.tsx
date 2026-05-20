import { type ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Download, Pencil, Save, X } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { colors } from "../../config/constants/colors";
import { useUpdateReportMutation } from "../../redux/api/reportApi";
import type { ReportData } from "../../types/report.types";
import {
  ButtonSpinner,
  DataLabel,
  DataTable,
  DisclaimerText,
  DocMeta,
  DocTitle,
  EditError,
  EditTextarea,
  FindingBlock,
  FindingLabel,
  FindingText,
  Footer,
  HeaderLogo,
  HeaderLeft,
  HeaderRow,
  HeaderRule,
  InfoGrid,
  InfoItem,
  InfoItemLabel,
  InfoItemValue,
  Page,
  RecList,
  ReportContent,
  Section,
  SectionHeading,
  SectionText,
  Sheet,
  ThinRule,
  Toolbar,
  ToolbarButton,
} from "./DentalReport.styles";

interface DentalReportProps {
  data: ReportData;
  onClose?: () => void;
  autoDownload?: boolean;
}

type Severity = "high" | "moderate" | "info";

const HIGH_SEVERITY_CLASSES = new Set(["Periapical lesion", "Bone Loss"]);
const MODERATE_SEVERITY_CLASSES = new Set([
  "Caries",
  "impacted tooth",
  "Missing teeth",
  "Root Piece",
]);

function getSeverity(className: string): Severity {
  if (HIGH_SEVERITY_CLASSES.has(className)) return "high";
  if (MODERATE_SEVERITY_CLASSES.has(className)) return "moderate";
  return "info";
}

const SEVERITY_RANK: Record<Severity, number> = {
  high: 0,
  moderate: 1,
  info: 2,
};

interface ReportSections {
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

const SECTION_KEYS = [
  "EXAMINATION TYPE",
  "CLINICAL FINDINGS",
  "IMPRESSION",
  "RECOMMENDATIONS",
  "DISCLAIMER",
] as const;

function parseReportText(text: string): ReportSections {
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

function formatDateTime(iso: string, locale?: string): string {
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

function formatDate(iso?: string, locale?: string): string | undefined {
  if (!iso) return undefined;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString(locale || undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

const waitForPaint = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });

// Finds a page-break height that lands on a fully blank (white) pixel row so a
// break never cuts through a line of text. Scans the bottom ~38% of the
// candidate slice from the bottom up; falls back to the full height if the
// band has no blank row (e.g. a tainted canvas or wall-to-wall content).
function findBlankCut(
  ctx: CanvasRenderingContext2D,
  width: number,
  offset: number,
  maxSlice: number,
): number {
  const minSlice = Math.floor(maxSlice * 0.62);
  const bandTop = offset + minSlice;
  const bandHeight = Math.floor(maxSlice - minSlice);
  if (bandHeight <= 0) return maxSlice;

  let data: Uint8ClampedArray;
  try {
    data = ctx.getImageData(0, bandTop, width, bandHeight).data;
  } catch {
    return maxSlice;
  }

  for (let y = bandHeight - 1; y >= 0; y--) {
    let blank = true;
    const rowStart = y * width * 4;
    for (let x = 0; x < width; x++) {
      const i = rowStart + x * 4;
      if (data[i] < 248 || data[i + 1] < 248 || data[i + 2] < 248) {
        blank = false;
        break;
      }
    }
    if (blank) return minSlice + y;
  }
  return maxSlice;
}

function DentalReport({ data, onClose, autoDownload }: DentalReportProps) {
  const { t, i18n } = useTranslation();
  const locale = i18n.resolvedLanguage ?? i18n.language;
  const [report, setReport] = useState<ReportData>(data);
  useEffect(() => {
    setReport(data);
  }, [data]);

  const parsed = useMemo(
    () => parseReportText(report.report_text),
    [report.report_text],
  );

  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(report.report_text);
  const [updateReport, { isLoading: isSaving, error: saveError }] =
    useUpdateReportMutation();

  const sortedDetections = useMemo(
    () =>
      [...report.detections].sort((a, b) => {
        const sa = SEVERITY_RANK[getSeverity(a.class_name)];
        const sb = SEVERITY_RANK[getSeverity(b.class_name)];
        if (sa !== sb) return sa - sb;
        return b.confidence - a.confidence;
      }),
    [report.detections],
  );

  const generatedAt = formatDateTime(report.generated_at, locale);
  const reportDate = formatDate(report.generated_at, locale) ?? generatedAt;

  const handleDownloadPDF = async () => {
    if (isGeneratingPDF) return;
    setIsGeneratingPDF(true);

    try {
      await waitForPaint();
      if (document.fonts?.ready) await document.fonts.ready;

      const element = document.getElementById("report-content");
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: colors.white,
      });

      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const pxPerMm = canvas.width / pageWidth;
      const pageHeightPx = pageHeight * pxPerMm;
      const ctx = canvas.getContext("2d");

      // Whitespace added above content on every page after the first, so a
      // continued page doesn't start flush against the sheet's top edge.
      const continuationTopMarginMm = 14;
      const continuationTopMarginPx = continuationTopMarginMm * pxPerMm;

      // Whitespace reserved below content on every page that is followed by a
      // page break, so content doesn't run into the sheet's bottom edge.
      const bottomMarginMm = 14;
      const bottomMarginPx = bottomMarginMm * pxPerMm;

      let offset = 0;
      let pageIndex = 0;

      while (offset < canvas.height) {
        const topMarginMm = pageIndex === 0 ? 0 : continuationTopMarginMm;
        const topMarginPx = pageIndex === 0 ? 0 : continuationTopMarginPx;
        const remaining = canvas.height - offset;
        let sliceHeight = Math.min(
          pageHeightPx - topMarginPx - bottomMarginPx,
          remaining,
        );

        // For non-final pages, pull the cut up to the nearest blank row so a
        // page break never lands in the middle of a line of text.
        if (sliceHeight < remaining && ctx) {
          sliceHeight = findBlankCut(ctx, canvas.width, offset, sliceHeight);
        }

        const pageCanvas = document.createElement("canvas");
        pageCanvas.width = canvas.width;
        pageCanvas.height = Math.round(sliceHeight);
        const pageCtx = pageCanvas.getContext("2d");
        if (pageCtx) {
          pageCtx.fillStyle = colors.white;
          pageCtx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
          pageCtx.drawImage(
            canvas,
            0,
            offset,
            canvas.width,
            sliceHeight,
            0,
            0,
            canvas.width,
            sliceHeight,
          );
        }

        if (pageIndex > 0) pdf.addPage();
        pdf.addImage(
          pageCanvas.toDataURL("image/png"),
          "PNG",
          0,
          topMarginMm,
          pageWidth,
          sliceHeight / pxPerMm,
        );

        offset += sliceHeight;
        pageIndex++;
      }

      const patientName = report.patient.name
        .replace(/\s+/g, "-")
        .toLowerCase();
      const date = new Date(report.generated_at).toISOString().split("T")[0];
      pdf.save(`odonto-report-${patientName}-${date}.pdf`);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const autoDownloadDone = useRef(false);
  useEffect(() => {
    if (!autoDownload || autoDownloadDone.current) return;
    autoDownloadDone.current = true;
    (async () => {
      await handleDownloadPDF();
      onClose?.();
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoDownload]);

  const handleStartEdit = () => {
    setDraftText(report.report_text);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleSaveEdit = async () => {
    try {
      const updated = await updateReport({
        report_id: report.report_id,
        report_text: draftText,
      }).unwrap();
      setReport((prev) => ({ ...prev, ...updated, report_text: draftText }));
      setIsEditing(false);
    } catch {
      // failure surfaced via saveError
    }
  };

  const radiographLabel = report.radiograph_ids.length
    ? report.radiograph_ids.map((id) => `#${id}`).join(", ")
    : "—";

  return (
    <Page>
      <Sheet>
        <Toolbar>
          {isEditing ? (
            <>
              <ToolbarButton
                onClick={handleSaveEdit}
                disabled={isSaving}
                $primary
              >
                {isSaving ? (
                  <>
                    <ButtonSpinner />
                    {t("diagnosis.report.document.toolbar.saving")}
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    {t("diagnosis.report.document.toolbar.saveChanges")}
                  </>
                )}
              </ToolbarButton>
              <ToolbarButton onClick={handleCancelEdit} disabled={isSaving}>
                <X size={16} />
                {t("diagnosis.report.document.toolbar.cancel")}
              </ToolbarButton>
            </>
          ) : (
            <>
              <ToolbarButton
                onClick={handleDownloadPDF}
                disabled={isGeneratingPDF}
                $primary
              >
                {isGeneratingPDF ? (
                  <>
                    <ButtonSpinner />
                    {t("diagnosis.report.document.toolbar.downloading")}
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    {t("diagnosis.report.document.toolbar.downloadPdf")}
                  </>
                )}
              </ToolbarButton>
              <ToolbarButton
                onClick={handleStartEdit}
                disabled={isGeneratingPDF}
              >
                <Pencil size={16} />
                {t("diagnosis.report.document.toolbar.editReport")}
              </ToolbarButton>
              {onClose && (
                <ToolbarButton onClick={onClose} disabled={isGeneratingPDF}>
                  <X size={16} />
                  {t("diagnosis.report.document.toolbar.close")}
                </ToolbarButton>
              )}
            </>
          )}
        </Toolbar>

        <ReportContent id="report-content">
          <HeaderRow>
            <HeaderLeft>
              <DocTitle>{t("diagnosis.report.document.title")}</DocTitle>
              <DocMeta>
                <div>
                  {t("diagnosis.report.document.reportId", {
                    id: report.report_id,
                  })}
                </div>
                <div>{generatedAt}</div>
              </DocMeta>
            </HeaderLeft>
            <HeaderLogo src="/odonto_logo.png" alt="Odonto" />
          </HeaderRow>
          <HeaderRule />

          <InfoGrid>
            <InfoItem>
              <InfoItemLabel>
                {t("diagnosis.report.document.labels.patient")}
              </InfoItemLabel>
              <InfoItemValue>{report.patient.name}</InfoItemValue>
            </InfoItem>
            <InfoItem>
              <InfoItemLabel>
                {t("diagnosis.report.document.labels.referringDentist")}
              </InfoItemLabel>
              <InfoItemValue>Dr. {report.dentist.name}</InfoItemValue>
            </InfoItem>
            <InfoItem>
              <InfoItemLabel>
                {t("diagnosis.report.document.labels.dob")}
              </InfoItemLabel>
              <InfoItemValue>
                {formatDate(report.patient.dob, locale) ?? "—"}
              </InfoItemValue>
            </InfoItem>
            <InfoItem>
              <InfoItemLabel>
                {t("diagnosis.report.document.labels.reportDate")}
              </InfoItemLabel>
              <InfoItemValue>{reportDate}</InfoItemValue>
            </InfoItem>
            <InfoItem>
              <InfoItemLabel>
                {t("diagnosis.report.document.labels.patientId")}
              </InfoItemLabel>
              <InfoItemValue>{report.patient.id ?? "—"}</InfoItemValue>
            </InfoItem>
            <InfoItem>
              <InfoItemLabel>
                {t("diagnosis.report.document.labels.radiographs")}
              </InfoItemLabel>
              <InfoItemValue>{radiographLabel}</InfoItemValue>
            </InfoItem>
          </InfoGrid>
          <ThinRule />

          {isEditing ? (
            <Section>
              {saveError && (
                <EditError role="alert">
                  {t("diagnosis.report.document.edit.saveError")}
                </EditError>
              )}
              <EditTextarea
                value={draftText}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  setDraftText(e.target.value)
                }
                spellCheck={false}
                aria-label={t("diagnosis.report.document.edit.ariaLabel")}
              />
            </Section>
          ) : (
            <>
              <Section>
                <SectionHeading>
                  {t("diagnosis.report.document.sections.examinationType")}
                </SectionHeading>
                <SectionText>{parsed.examination}</SectionText>
              </Section>

              <Section>
                <SectionHeading>
                  {t("diagnosis.report.document.sections.clinicalFindings")}
                </SectionHeading>
                {parsed.findings.high && (
                  <FindingBlock>
                    <FindingLabel>
                      {t("diagnosis.report.document.sections.highSeverity")}
                    </FindingLabel>
                    <FindingText>{parsed.findings.high}</FindingText>
                  </FindingBlock>
                )}
                {parsed.findings.moderate && (
                  <FindingBlock>
                    <FindingLabel>
                      {t("diagnosis.report.document.sections.moderateSeverity")}
                    </FindingLabel>
                    <FindingText>{parsed.findings.moderate}</FindingText>
                  </FindingBlock>
                )}
                {parsed.findings.informational && (
                  <FindingBlock>
                    <FindingLabel>
                      {t("diagnosis.report.document.sections.informational")}
                    </FindingLabel>
                    <FindingText>{parsed.findings.informational}</FindingText>
                  </FindingBlock>
                )}
              </Section>

              <Section>
                <SectionHeading>
                  {t("diagnosis.report.document.sections.impression")}
                </SectionHeading>
                <SectionText>{parsed.impression}</SectionText>
              </Section>

              <Section>
                <SectionHeading>
                  {t("diagnosis.report.document.sections.recommendations")}
                </SectionHeading>
                <RecList>
                  {parsed.recommendations.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </RecList>
              </Section>

              <Section>
                <SectionHeading>
                  {t("diagnosis.report.document.sections.disclaimer")}
                </SectionHeading>
                <DisclaimerText>{parsed.disclaimer}</DisclaimerText>
              </Section>
            </>
          )}

          <Section>
            <DataLabel>{t("diagnosis.report.document.data.title")}</DataLabel>
            {sortedDetections.length === 0 ? (
              <SectionText>
                {t("diagnosis.report.document.data.noDetections")}
              </SectionText>
            ) : (
              <DataTable>
                <thead>
                  <tr>
                    <th>{t("diagnosis.report.document.data.finding")}</th>
                    <th>{t("diagnosis.report.document.data.severity")}</th>
                    <th>{t("diagnosis.report.document.data.count")}</th>
                    <th>{t("diagnosis.report.document.data.confidence")}</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedDetections.map((d) => (
                    <tr key={d.class_name}>
                      <td>{d.class_name}</td>
                      <td>
                        {t(
                          `diagnosis.report.document.data.severityLabels.${getSeverity(
                            d.class_name,
                          )}`,
                        )}
                      </td>
                      <td>{d.count}</td>
                      <td>{Math.round(d.confidence * 100)}%</td>
                    </tr>
                  ))}
                </tbody>
              </DataTable>
            )}
          </Section>

          <Footer>
            {t("diagnosis.report.document.footer", {
              id: report.report_id,
              date: generatedAt,
            })}
          </Footer>
        </ReportContent>
      </Sheet>
    </Page>
  );
}

const DEMO_DATA: ReportData = {
  report_id: 1,
  report_text: `EXAMINATION TYPE
The patient, John Doe, underwent a panoramic radiographic examination on May 19, 2026, as referred by Dr. Tesnim Mansour. This imaging modality was utilized to provide a comprehensive overview of the dental and maxillofacial region, allowing for the assessment of various dental structures and the detection of potential pathological conditions.

CLINICAL FINDINGS
a) HIGH SEVERITY — Two periapical radiolucencies consistent with apical periodontitis are identified at the apices of the affected teeth, indicating active infectious processes requiring urgent intervention.
b) MODERATE SEVERITY — Three teeth present with radiolucencies within the coronal tooth structure consistent with dental caries. One impacted tooth with incomplete eruption is observed in the posterior region. A retained root fragment is identified and may serve as a potential source of infection.
c) INFORMATIONAL — Five existing restorative fillings are noted and require monitoring. One previously endodontically treated tooth is stable.

IMPRESSION
The panoramic radiographic examination of John Doe reveals a complex clinical picture with multiple findings of varying severity. The presence of periapical lesions represents the most urgent clinical concern, while the carious lesions, impacted tooth, and retained root fragment require timely intervention. The cumulative diagnostic weight of these findings indicates a need for prompt clinical attention.

RECOMMENDATIONS
1. Urgent endodontic evaluation or retreatment for teeth with periapical radiolucencies.
2. Restorative treatment for the three teeth affected by dental caries.
3. Surgical evaluation for the impacted tooth and assessment for follicular cyst formation.
4. Surgical extraction of the retained root fragment to prevent infectious sequelae.
5. Routine monitoring of existing restorations at the next scheduled visit.

DISCLAIMER
The findings reported herein must be correlated with a comprehensive clinical examination and complete patient history by a licensed professional. This report was generated by the Dental Radiology Reporting System.`,
  generated_at: new Date().toISOString(),
  model_used: "llama-3.3-70b-versatile",
  radiograph_ids: [15],
  patient: { name: "John Doe", dob: "1985-03-22", id: "PT-00421" },
  dentist: { name: "Tesnim Mansour" },
  detections: [
    { class_name: "Periapical lesion", confidence: 0.81, count: 2 },
    { class_name: "Caries", confidence: 0.74, count: 3 },
    { class_name: "impacted tooth", confidence: 0.95, count: 1 },
    { class_name: "Root Piece", confidence: 0.88, count: 1 },
    { class_name: "Filling", confidence: 0.89, count: 5 },
    { class_name: "Root Canal Treatment", confidence: 0.91, count: 1 },
  ],
};

export function DentalReportDemo() {
  return <DentalReport data={DEMO_DATA} />;
}

export default DentalReport;
