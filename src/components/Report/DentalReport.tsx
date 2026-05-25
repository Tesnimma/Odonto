import {
  type ChangeEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useTranslation } from "react-i18next";
import { Download, Pencil, Save, X } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { colors } from "../../config/constants/colors";
import { useUpdateReportMutation } from "../../redux/api/reportApi";
import { useRole } from "../../hooks/useRole";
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
import {
  formatDate,
  formatDateTime,
  parseReportText,
} from "../../utils/parseReportText";

interface DentalReportProps {
  data: ReportData;
  onClose?: () => void;
  autoDownload?: boolean;
}

type Severity = "high" | "moderate" | "info";

const SEVERITY_MAP: Record<string, Severity> = {
  "Periapical lesion": "high",
  "Bone Loss": "high",
  "Caries": "moderate",
  "impacted tooth": "moderate",
  "Missing teeth": "moderate",
  "Root Piece": "moderate",
};

function getSeverity(className: string): Severity {
  return SEVERITY_MAP[className] ?? "info";
}

const SEVERITY_RANK: Record<Severity, number> = {
  high: 0,
  moderate: 1,
  info: 2,
};

const waitForPaint = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });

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
  const { isDentist } = useRole();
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

  const handleDownloadPDF = useCallback(async () => {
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


      const continuationTopMarginMm = 14;
      const continuationTopMarginPx = continuationTopMarginMm * pxPerMm;

  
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
  }, [isGeneratingPDF, report]);

  const autoDownloadDone = useRef(false);
  useEffect(() => {
    if (!autoDownload || autoDownloadDone.current) return;
    autoDownloadDone.current = true;
    (async () => {
      await handleDownloadPDF();
      onClose?.();
    })();
  }, [autoDownload, handleDownloadPDF, onClose]);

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
    } catch (err) {
      console.error("Failed to save report changes", err);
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
              {isDentist && (
                <ToolbarButton
                  onClick={handleStartEdit}
                  disabled={isGeneratingPDF}
                >
                  <Pencil size={16} />
                  {t("diagnosis.report.document.toolbar.editReport")}
                </ToolbarButton>
              )}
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
                  {parsed.recommendations.map((rec) => (
                    <li key={rec}>{rec}</li>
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

export default DentalReport;
