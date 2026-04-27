import { useState } from "react";
import DiagnosisBanner from "./components/DiagnosisBanner/DiagnosisBanner";
import XRayViewer from "./components/XRayViewer/XRayViewer";
import FindingsList from "./components/FindingsList/FindingsList";
import ValidationForm from "./components/ValidationForm/ValidationForm";
import ReportCard from "./components/ReportCard/ReportCard";
import {
  mockFindings,
  mockDiagnosisStatus,
  mockDiagnosisDate,
} from "../radiographs/mockDiagnosisData";
import type { FindingValidation } from "../../types/diagnosis.types";
import {
  TabContainer,
  ContentWrapper,
  FindingsSection,
  ValidationSection,
  ReportSection,
} from "./AIDiagnosisTab.styles";

interface AIDiagnosisTabProps {
  patientId?: string | number;
  radiographId?: string;
}

function AIDiagnosisTab({ patientId, radiographId }: AIDiagnosisTabProps) {
  // TODO: replace mock data with GET /api/patients/${patientId}/diagnosis/${radiographId}

  const [selectedFindingId, setSelectedFindingId] = useState<number | null>(
    null,
  );
  const [validations, setValidations] = useState<FindingValidation>({});
  const [dentistFeedback, setDentistFeedback] = useState("");

  const handleConfirm = (findingId: number) => {
    setSelectedFindingId(findingId);
    setValidations((prev) => ({
      ...prev,
      [findingId]: {
        ...prev[findingId],
        confirmed: true,
        rejected: false,
      },
    }));
  };

  const handleReject = (findingId: number) => {
    setSelectedFindingId(findingId);
    setValidations((prev) => ({
      ...prev,
      [findingId]: {
        ...prev[findingId],
        confirmed: false,
        rejected: true,
      },
    }));
  };

  return (
    <TabContainer>
      <DiagnosisBanner
        status={mockDiagnosisStatus}
        date={mockDiagnosisDate}
        findingCount={mockFindings.length}
      />

      <ContentWrapper>
        <XRayViewer
          findings={mockFindings}
          selectedFindingId={selectedFindingId}
          onSelectFinding={setSelectedFindingId}
        />

        <FindingsSection>
          <FindingsList
            findings={mockFindings}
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
            findings={mockFindings}
            validations={validations}
            feedback={dentistFeedback}
          />
        </ReportSection>
      </ContentWrapper>
    </TabContainer>
  );
}

export default AIDiagnosisTab;
