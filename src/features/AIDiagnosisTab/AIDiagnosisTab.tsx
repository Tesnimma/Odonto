import { useEffect, useMemo, useRef, useState } from "react";
import DiagnosisBanner from "./components/DiagnosisBanner/DiagnosisBanner";
import XRayViewer from "./components/XRayViewer/XRayViewer";
import FindingsList from "./components/FindingsList/FindingsList";
import ReportCard from "./components/ReportCard/ReportCard";
import FeedbackToolbar from "./components/FeedbackToolbar/FeedbackToolbar";
import ClassPickerModal from "./components/ClassPickerModal/ClassPickerModal";
import type { FindingValidation } from "../../types/diagnosis.types";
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

function AIDiagnosisTab({ diagnosisId, imageUrl }: AIDiagnosisTabProps) {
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

  const status = isLoading
    ? "processing"
    : diagnosis?.status === "pending_review"
      ? "done"
      : "processing";

  const [selectedFindingId, setSelectedFindingId] = useState<number | null>(
    null,
  );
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
      setValidations({});
    } catch {}
  };

  const manualAnnotations = useMemo(
    () => feedbackAnnotations.filter((a) => a.type === "manual"),
    [feedbackAnnotations],
  );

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
        <XRayViewer
          findings={findings}
          selectedFindingId={selectedFindingId}
          onSelectFinding={setSelectedFindingId}
          imageUrl={imageUrl}
          onImageLoad={(width, height) => setImageDims({ width, height })}
          drawMode={drawLightboxOpen}
          onCloseDrawMode={() => setDrawLightboxOpen(false)}
          onBoxDrawn={handleBoxDrawn}
          manualAnnotations={manualAnnotations}
          feedbackAnnotations={feedbackAnnotations}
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
          <ReportCard findings={findings} validations={validations} />
        </ReportSection>
      </ContentWrapper>
      <ClassPickerModal
        open={classPickerOpen}
        onConfirm={handleClassConfirm}
        onCancel={handleClassCancel}
      />
    </TabContainer>
  );
}

export default AIDiagnosisTab;
