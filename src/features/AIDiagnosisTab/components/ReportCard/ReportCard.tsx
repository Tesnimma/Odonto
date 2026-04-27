import { useState } from "react";
import { FileText, Download } from "lucide-react";
import { useTranslation } from "react-i18next";
import type {
  Finding,
  FindingValidation,
} from "../../../../types/diagnosis.types";
import {
  CardContainer,
  CardHeader,
  CardBody,
  StatusLine,
  StatusDot,
  SummaryText,
  GenerateButton,
  ReportPreviewContainer,
  ReportPreviewBox,
  ReportSection,
  ReportSectionTitle,
  ReportText,
  ReportItem,
  DownloadButton,
  LoadingSpinner,
  SuccessIcon,
} from "./ReportCard.styles";
import { getDiagnosisFindingText } from "../../utils/diagnosisI18n";

interface ReportCardProps {
  findings: Finding[];
  validations: FindingValidation;
  feedback: string;
}

function ReportCard({ findings, validations, feedback }: ReportCardProps) {
  const { t } = useTranslation();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);

  const validatedFindings = Object.entries(validations).filter(
    ([_, validation]) =>
      validation.confirmed !== undefined || validation.rejected !== undefined,
  );
  const totalFindings = findings.length;

  const getStatusDot = () => {
    if (!isGenerated) {
      if (validatedFindings.length === 0) return "pending";
      if (validatedFindings.length < totalFindings) return "partial";
      return "complete";
    }
    return "complete";
  };

  const getStatusText = () => {
    if (isGenerated) {
      return t("diagnosis.report.status.generated");
    }
    if (validatedFindings.length === 0) {
      return t("diagnosis.report.status.pending");
    }
    if (validatedFindings.length < totalFindings) {
      return t("diagnosis.report.status.validatedProgress", {
        validated: validatedFindings.length,
        total: totalFindings,
      });
    }
    return t("diagnosis.report.status.ready");
  };

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsGenerating(false);
    setIsGenerated(true);
  };

  const handleDownloadPDF = () => {
    // TODO: Implement PDF download
    console.log(t("diagnosis.report.downloadingMessage"));
  };

  const confirmedFindings = findings.filter(
    (f) => validations[f.id]?.confirmed === true,
  );
  const rejectedFindings = findings.filter(
    (f) => validations[f.id]?.rejected === true,
  );
  const trimmedFeedback = feedback.trim();

  return (
    <CardContainer>
      <CardHeader>
        <FileText size={18} />
        {t("diagnosis.report.title")}
      </CardHeader>

      <CardBody>
        <StatusLine>
          <StatusDot $status={getStatusDot()} />
          {getStatusText()}
        </StatusLine>

        <SummaryText>
          {isGenerated
            ? t("diagnosis.report.summary.generated")
            : validatedFindings.length === 0
              ? t("diagnosis.report.summary.pending")
              : t("diagnosis.report.summary.inProgress")}
        </SummaryText>

        <GenerateButton
          disabled={validatedFindings.length === 0 || isGenerated}
          onClick={handleGenerateReport}
        >
          {isGenerating ? (
            <>
              <LoadingSpinner />
              {t("diagnosis.report.actions.generating")}
            </>
          ) : isGenerated ? (
            <>
              <SuccessIcon>✓</SuccessIcon>
              {t("diagnosis.report.actions.generated")}
            </>
          ) : (
            t("diagnosis.report.actions.generate")
          )}
        </GenerateButton>

        {isGenerated && (
          <ReportPreviewContainer>
            <ReportPreviewBox>
              {confirmedFindings.length > 0 && (
                <ReportSection>
                  <ReportSectionTitle>
                    {t("diagnosis.report.sections.confirmed")}
                  </ReportSectionTitle>
                  {confirmedFindings.map((finding) => (
                    <ReportItem key={finding.id}>
                      <strong>
                        {getDiagnosisFindingText(t, finding, "name")}
                      </strong>{" "}
                      {" - "} {getDiagnosisFindingText(t, finding, "tooth")} (
                      {t("diagnosis.report.confidence", {
                        value: Math.round(finding.confidence * 100),
                      })}
                      )
                    </ReportItem>
                  ))}
                </ReportSection>
              )}

              {rejectedFindings.length > 0 && (
                <ReportSection>
                  <ReportSectionTitle>
                    {t("diagnosis.report.sections.rejected")}
                  </ReportSectionTitle>
                  {rejectedFindings.map((finding) => (
                    <ReportItem $rejected key={finding.id}>
                      <strong>
                        {getDiagnosisFindingText(t, finding, "name")}
                      </strong>{" "}
                      {" - "} {getDiagnosisFindingText(t, finding, "tooth")}
                    </ReportItem>
                  ))}
                </ReportSection>
              )}

              {trimmedFeedback && (
                <ReportSection>
                  <ReportSectionTitle>
                    {t("diagnosis.report.sections.feedback")}
                  </ReportSectionTitle>
                  <ReportText>{trimmedFeedback}</ReportText>
                </ReportSection>
              )}
            </ReportPreviewBox>

            <DownloadButton onClick={handleDownloadPDF}>
              <Download size={16} />
              {t("diagnosis.report.actions.download")}
            </DownloadButton>
          </ReportPreviewContainer>
        )}
      </CardBody>
    </CardContainer>
  );
}

export default ReportCard;
