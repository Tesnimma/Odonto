import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import DiagnosisBanner from "./components/DiagnosisBanner/DiagnosisBanner";
import XRayViewer from "./components/XRayViewer/XRayViewer";
import FindingsList from "./components/FindingsList/FindingsList";
import FeedbackToolbar from "./components/FeedbackToolbar/FeedbackToolbar";
import ClassPickerModal from "./components/ClassPickerModal/ClassPickerModal";
import ExplainPanel from "./components/ExplainPanel/ExplainPanel";
import CustomButton from "../../components/CustomButton/CustomButton";
import DentalReport from "../../components/Report/DentalReport";
import useGenerateReport from "../../hooks/useGenerateReport";
import type {
  DiagnosisStatus,
  FindingValidation,
} from "../../types/diagnosis.types";
import type { FeedbackAnnotation } from "../../types/feedback.types";
import {
  FINDING_KEY_TO_CLASS,
  type FindingClass,
} from "../../types/feedback.types";
import {
  TabContainer,
  ContentWrapper,
  FindingsSection,
  ReportSection,
  GenerateReportError,
  FeedbackSuccess,
} from "./AIDiagnosisTab.styles";
import {
  useGetDiagnosisQuery,
  useSubmitDiagnosisFeedbackMutation,
} from "../../redux/api/diagnosisApi";
import { enrichFindingsWithTeeth } from "./utils/toothEstimate";
import { STORAGE_KEYS } from "../../config/constants/storageKeys";

interface FeedbackDraft {
  feedbackAnnotations: FeedbackAnnotation[];
  validations: FindingValidation;
}

function loadDraft(diagnosisId: number): FeedbackDraft | null {
  try {
    const raw = localStorage.getItem(
      STORAGE_KEYS.DIAGNOSIS_FEEDBACK_DRAFT(diagnosisId),
    );
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FeedbackDraft;
    if (!Array.isArray(parsed.feedbackAnnotations)) return null;
    return parsed;
  } catch {
    return null;
  }
}

interface AIDiagnosisTabProps {
  diagnosisId?: number | null;
  imageUrl?: string;
}

interface PendingBbox {
  x: number;
  y: number;
  width: number;
  height: number;
}

const FINDING_KEY_TO_YOLO_CLASS: Record<string, string> = {
  Caries: "Caries",
  Crown: "Crown",
  Filling: "Filling",
  Implant: "Implant",
  MissingTeeth: "Missing teeth",
  PeriapicalLesion: "Periapical lesion",
  RootCanalTreatment: "Root Canal Treatment",
  RootPiece: "Root Piece",
  ImpactedTooth: "impacted tooth",
};

function AIDiagnosisTab({ diagnosisId, imageUrl }: AIDiagnosisTabProps) {
  const { t, i18n } = useTranslation();
  const { data: diagnosis, isLoading } = useGetDiagnosisQuery(diagnosisId!, {
    skip: !diagnosisId,
  });

  const [imageDims, setImageDims] = useState<{
    width: number;
    height: number;
  } | null>(null);

  const findings = useMemo(
    () =>
      enrichFindingsWithTeeth(
        diagnosis?.findings ?? [],
        imageDims?.width ?? 0,
        imageDims?.height ?? 0,
      ),
    [diagnosis?.findings, imageDims],
  );

  const status: DiagnosisStatus =
    isLoading || !diagnosis ? "processing" : "done";

  const [selectedFindingId, setSelectedFindingId] = useState<number | null>(
    null,
  );

  const [explainPanelOpen, setExplainPanelOpen] = useState(false);
  const [validations, setValidations] = useState<FindingValidation>({});
  const [drawLightboxOpen, setDrawLightboxOpen] = useState(false);
  const [feedbackAnnotations, setFeedbackAnnotations] = useState<
    FeedbackAnnotation[]
  >([]);
  const [pendingBbox, setPendingBbox] = useState<PendingBbox | null>(null);
  const [classPickerOpen, setClassPickerOpen] = useState(false);

  const draftHydratedFor = useRef<number | null>(null);
  useEffect(() => {
    if (!diagnosisId) return;
    if (draftHydratedFor.current === diagnosisId) return;
    const draft = loadDraft(diagnosisId);
    setFeedbackAnnotations(draft?.feedbackAnnotations ?? []);
    setValidations(draft?.validations ?? {});
    draftHydratedFor.current = diagnosisId;
  }, [diagnosisId]);

  useEffect(() => {
    if (!diagnosisId || draftHydratedFor.current !== diagnosisId) return;
    const key = STORAGE_KEYS.DIAGNOSIS_FEEDBACK_DRAFT(diagnosisId);
    if (
      feedbackAnnotations.length === 0 &&
      Object.keys(validations).length === 0
    ) {
      localStorage.removeItem(key);
      return;
    }
    try {
      localStorage.setItem(
        key,
        JSON.stringify({ feedbackAnnotations, validations }),
      );
    } catch {}
  }, [diagnosisId, feedbackAnnotations, validations]);

  const [submitFeedback, { isLoading: isSubmitting }] =
    useSubmitDiagnosisFeedbackMutation();
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  useEffect(() => {
    if (!feedbackSuccess) return;
    const id = setTimeout(() => setFeedbackSuccess(false), 3000);
    return () => clearTimeout(id);
  }, [feedbackSuccess]);

  const {
    generate,
    data: reportData,
    loading: isGeneratingReport,
    error: reportError,
    reset: resetReport,
  } = useGenerateReport();
  const [showReport, setShowReport] = useState(false);
  const hasFindings = findings.length > 0;
  const hasManualAnnotations = feedbackAnnotations.some(
    (a) => a.type === "manual",
  );
  const allFindingsRejected =
    hasFindings && findings.every((f) => validations[f.id]?.rejected === true);
  const canGenerateReport =
    Boolean(diagnosis?.radiographId) &&
    (hasManualAnnotations || (hasFindings && !allFindingsRejected));

  const handleGenerateReport = async () => {
    if (!canGenerateReport || !diagnosis?.radiographId) return;

    const confirmedFindings = findings.filter(
      (f) => validations[f.id]?.confirmed === true,
    );

    // If nothing confirmed yet, use all findings
    const findingsToReport =
      confirmedFindings.length > 0
        ? confirmedFindings
        : allFindingsRejected && hasManualAnnotations
          ? []
          : findings;

    const aggregated: Record<
      string,
      {
        class_name: string;
        confidence: number;
        count: number;
      }
    > = {};

    for (const f of findingsToReport) {
      const className = FINDING_KEY_TO_YOLO_CLASS[f.findingKey] ?? f.findingKey;
      if (!aggregated[className]) {
        aggregated[className] = {
          class_name: className,
          confidence: f.confidence,
          count: 0,
        };
      }
      aggregated[className].count++;
      aggregated[className].confidence = Math.max(
        aggregated[className].confidence,
        f.confidence,
      );
    }

    const manualAnnotations = feedbackAnnotations.filter(
      (a) => a.type === "manual",
    );
    for (const annotation of manualAnnotations) {
      const className = annotation.className;
      if (!aggregated[className]) {
        aggregated[className] = {
          class_name: className,
          confidence: 1.0,
          count: 0,
        };
      }
      aggregated[className].count++;
    }

    try {
      console.log("Generating report with language:", i18n.language);
      await generate({
        radiograph_ids: [diagnosis.radiographId],
        language: i18n.language,
        detections: Object.values(aggregated),
      });
      setShowReport(true);
    } catch {
    }
  };

  const handleConfirm = (findingId: number) => {
    const finding = findings.find((f) => f.id === findingId);
    if (!finding) return;
    setSelectedFindingId(findingId);
    setFeedbackAnnotations((prev) => {
      const without = prev.filter((a) => a.findingId !== findingId);
      return [
        ...without,
        {
          tempId: crypto.randomUUID(),
          type: "approved",
          findingId,
          bbox: finding.bbox,
          className: FINDING_KEY_TO_CLASS[finding.findingKey],
          toothNumber: finding.toothNumber
            ? Number(finding.toothNumber)
            : undefined,
        },
      ];
    });
    setValidations((prev) => ({
      ...prev,
      [findingId]: { confirmed: true, rejected: false },
    }));
  };

  const handleReject = (findingId: number) => {
    const finding = findings.find((f) => f.id === findingId);
    if (!finding) return;
    setSelectedFindingId(findingId);
    setFeedbackAnnotations((prev) => {
      const without = prev.filter((a) => a.findingId !== findingId);
      return [
        ...without,
        {
          tempId: crypto.randomUUID(),
          type: "rejected",
          findingId,
          bbox: finding.bbox,
          className: FINDING_KEY_TO_CLASS[finding.findingKey],
          toothNumber: finding.toothNumber
            ? Number(finding.toothNumber)
            : undefined,
        },
      ];
    });
    setValidations((prev) => ({
      ...prev,
      [findingId]: { confirmed: false, rejected: true },
    }));
  };

  const handleBoxDrawn = (bbox: PendingBbox) => {
    setPendingBbox(bbox);
    setClassPickerOpen(true);
  };

  const handleClassConfirm = (className: FindingClass) => {
    if (!pendingBbox) {
      setClassPickerOpen(false);
      return;
    }
    setFeedbackAnnotations((prev) => [
      ...prev,
      {
        tempId: crypto.randomUUID(),
        type: "manual",
        bbox: pendingBbox,
        className,
      },
    ]);
    setPendingBbox(null);
    setClassPickerOpen(false);
  };

  const handleClassCancel = () => {
    setPendingBbox(null);
    setClassPickerOpen(false);
  };

  const handleSubmitFeedback = async () => {
    if (!diagnosisId || feedbackAnnotations.length === 0) return;
    if (!imageDims) return;
    const { width: imgW, height: imgH } = imageDims;
    const normalizedAnnotations = feedbackAnnotations.map((a) => ({
      ...a,
      bbox:
        a.type === "manual"
          ? a.bbox
          : {
              x: a.bbox.x / imgW,
              y: a.bbox.y / imgH,
              width: a.bbox.width / imgW,
              height: a.bbox.height / imgH,
            },
    }));
    try {
      await submitFeedback({
        diagnosisId,
        annotations: normalizedAnnotations,
      }).unwrap();
      setFeedbackAnnotations([]);
      setFeedbackSuccess(true);
    } catch {}
  };

  const manualAnnotations = useMemo(
    () => feedbackAnnotations.filter((a) => a.type === "manual"),
    [feedbackAnnotations],
  );

  const handleRemoveManualAnnotation = (annotationId: string) => {
    setFeedbackAnnotations((prev) =>
      prev.filter(
        (annotation) =>
          annotation.type !== "manual" || annotation.tempId !== annotationId,
      ),
    );
  };

  const handleSelectFindingFromViewer = (findingId: number) => {
    setSelectedFindingId(findingId);
    setExplainPanelOpen(true);
  };

  const selectedFinding =
    findings.find((f) => f.id === selectedFindingId) ?? null;

  return (
    <TabContainer>
      <DiagnosisBanner
        status={status}
        date={diagnosis?.createdAt}
        findingCount={findings.length}
      />
      <ContentWrapper>
        <FeedbackToolbar
          onOpenDrawMode={() => setDrawLightboxOpen(true)}
          annotationCount={feedbackAnnotations.length}
          onSubmit={handleSubmitFeedback}
          isSubmitting={isSubmitting}
        />
        {feedbackSuccess && (
          <FeedbackSuccess role="status">
            {t("diagnosis.feedback.success")}
          </FeedbackSuccess>
        )}
        <XRayViewer
          findings={findings}
          selectedFindingId={selectedFindingId}
          onSelectFinding={handleSelectFindingFromViewer}
          imageUrl={imageUrl}
          onImageLoad={(width, height) => setImageDims({ width, height })}
          drawMode={drawLightboxOpen}
          onCloseDrawMode={() => setDrawLightboxOpen(false)}
          onBoxDrawn={handleBoxDrawn}
          manualAnnotations={manualAnnotations}
          feedbackAnnotations={feedbackAnnotations}
          onRemoveManualAnnotation={handleRemoveManualAnnotation}
        />
        <FindingsSection>
          <FindingsList
            findings={findings}
            selectedFindingId={selectedFindingId}
            validations={validations}
            onSelectFinding={setSelectedFindingId}
            onConfirmFinding={handleConfirm}
            onRejectFinding={handleReject}
          />
        </FindingsSection>
        <ReportSection>
          <CustomButton
            variant="primary"
            size="md"
            fullWidth
            onClick={handleGenerateReport}
            loading={isGeneratingReport}
            loadingText={t("diagnosis.report.generateButton.loading")}
            disabled={!canGenerateReport}
          >
            {t("diagnosis.report.generateButton.label")}
          </CustomButton>
          {!!reportError && (
            <GenerateReportError role="alert">
              {t("diagnosis.report.generateButton.error")}
            </GenerateReportError>
          )}
        </ReportSection>
      </ContentWrapper>
      <ClassPickerModal
        open={classPickerOpen}
        onConfirm={handleClassConfirm}
        onCancel={handleClassCancel}
      />
      {showReport && reportData && (
        <DentalReport
          data={reportData}
          onClose={() => {
            setShowReport(false);
            resetReport();
          }}
        />
      )}
      <ExplainPanel
        finding={explainPanelOpen ? selectedFinding : null}
        imageUrl={imageUrl}
        onClose={() => {
          setSelectedFindingId(null);
          setExplainPanelOpen(false);
        }}
      />
    </TabContainer>
  );
}

export default AIDiagnosisTab;
