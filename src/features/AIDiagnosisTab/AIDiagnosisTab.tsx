import { useMemo, useState } from "react";
import DiagnosisBanner from "./components/DiagnosisBanner/DiagnosisBanner";
import XRayViewer from "./components/XRayViewer/XRayViewer";
import FindingsList from "./components/FindingsList/FindingsList";
import ReportCard from "./components/ReportCard/ReportCard";
import type { FindingValidation } from "../../types/diagnosis.types";
import {
  TabContainer,
  ContentWrapper,
  FindingsSection,
  ReportSection,
} from "./AIDiagnosisTab.styles";
import { useGetDiagnosisQuery } from "../../redux/api/diagnosisApi";
import { enrichFindingsWithTeeth } from "./utils/toothEstimate";

interface AIDiagnosisTabProps {
  diagnosisId?: number | null;  // ← changed from radiographId
  imageUrl?: string;
}

function AIDiagnosisTab({ diagnosisId, imageUrl }: AIDiagnosisTabProps) {
  const { data: diagnosis, isLoading } = useGetDiagnosisQuery(diagnosisId!, {
    skip: !diagnosisId,
  });

  const [imageDims, setImageDims] = useState<{ width: number; height: number } | null>(null);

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

  const [selectedFindingId, setSelectedFindingId] = useState<number | null>(null);
  const [validations, setValidations] = useState<FindingValidation>({});

  const handleConfirm = (findingId: number) => {
    setSelectedFindingId(findingId);
    setValidations((prev) => ({
      ...prev,
      [findingId]: { ...prev[findingId], confirmed: true, rejected: false },
    }));
  };

  const handleReject = (findingId: number) => {
    setSelectedFindingId(findingId);
    setValidations((prev) => ({
      ...prev,
      [findingId]: { ...prev[findingId], confirmed: false, rejected: true },
    }));
  };

  return (
    <TabContainer>
      <DiagnosisBanner
        status={status}
        date={diagnosis?.createdAt}
        findingCount={findings.length}
      />
      <ContentWrapper>
        <XRayViewer
          findings={findings}
          selectedFindingId={selectedFindingId}
          onSelectFinding={setSelectedFindingId}
          imageUrl={imageUrl}
          onImageLoad={(width, height) => setImageDims({ width, height })}
        />
        <FindingsSection>
          <FindingsList
            findings={findings}          // ← real data
            selectedFindingId={selectedFindingId}
            validations={validations}
            onSelectFinding={setSelectedFindingId}
            onConfirmFinding={handleConfirm}
            onRejectFinding={handleReject}
          />
        </FindingsSection>
        <ReportSection>
          <ReportCard
            findings={findings}          // ← real data
            validations={validations}
          />
        </ReportSection>
      </ContentWrapper>
    </TabContainer>
  );
}

export default AIDiagnosisTab;
