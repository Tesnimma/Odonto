import { useState } from "react";
import DiagnosisBanner from "./components/DiagnosisBanner/DiagnosisBanner";
import XRayViewer from "./components/XRayViewer/XRayViewer";
import FindingsList from "./components/FindingsList/FindingsList";
import ValidationForm from "./components/ValidationForm/ValidationForm";
import ReportCard from "./components/ReportCard/ReportCard";
import type { FindingValidation } from "../../types/diagnosis.types";
import {
  TabContainer,
  ContentWrapper,
  FindingsSection,
  ValidationSection,
  ReportSection,
} from "./AIDiagnosisTab.styles";
import { useGetDiagnosisQuery } from "../../redux/api/diagnosisApi";

interface AIDiagnosisTabProps {
  diagnosisId?: number | null;  // ← changed from radiographId
  imageUrl?: string;
}

function AIDiagnosisTab({ diagnosisId, imageUrl }: AIDiagnosisTabProps) {
  const { data: diagnosis, isLoading } = useGetDiagnosisQuery(diagnosisId!, {
    skip: !diagnosisId,
  });

  const findings = diagnosis?.findings ?? [];
  const status = isLoading
    ? "processing"
    : diagnosis?.status === "pending_review"
      ? "done"
      : "processing";

  const [selectedFindingId, setSelectedFindingId] = useState<number | null>(null);
  const [validations, setValidations] = useState<FindingValidation>({});
  const [dentistFeedback, setDentistFeedback] = useState("");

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
        <ValidationSection>
          <ValidationForm
            feedback={dentistFeedback}
            onFeedbackChange={setDentistFeedback}
          />
        </ValidationSection>
        <ReportSection>
          <ReportCard
            findings={findings}          // ← real data
            validations={validations}
            feedback={dentistFeedback}
          />
        </ReportSection>
      </ContentWrapper>
    </TabContainer>
  );
}

export default AIDiagnosisTab;