import { useTranslation } from "react-i18next";
import type { Finding } from "../../../../types/diagnosis.types";
import FindingBox from "../FindingBox/FindingBox";
import {
  ViewerContainer,
  ImageContainer,
  PlaceholderImage,
  SvgOverlay,
  LegendContainer,
  LegendItem,
  XrayImage,
} from "./XRayViewer.styles";

interface XRayViewerProps {
  findings: Finding[];
  selectedFindingId?: number | null;
  onSelectFinding: (findingId: number) => void;
  imageUrl?: string;
}

function XRayViewer({
  findings,
  selectedFindingId,
  onSelectFinding,
  imageUrl,
}: XRayViewerProps) {
  const { t } = useTranslation();
  const svgWidth = 450;
  const svgHeight = 350;

  return (
    <ViewerContainer>
      <ImageContainer>
        {!imageUrl && (
          <PlaceholderImage>
          </PlaceholderImage>
        )}
        {imageUrl && <XrayImage src={imageUrl} alt={t("diagnosis.viewer.imageAlt")} />}

        <SvgOverlay
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          preserveAspectRatio="xMidYMid meet"
        >
          {findings.map((finding) => (
            <FindingBox
              key={finding.id}
              finding={finding}
              isSelected={selectedFindingId === finding.id}
              onClick={() => onSelectFinding(finding.id)}
            />
          ))}
        </SvgOverlay>
      </ImageContainer>

      <LegendContainer>
        <LegendItem $severity="urgent">
          {t("diagnosis.viewer.legend.urgent")}
        </LegendItem>
        <LegendItem $severity="moderate">
          {t("diagnosis.viewer.legend.moderate")}
        </LegendItem>
        <LegendItem $severity="watch">
          {t("diagnosis.viewer.legend.watch")}
        </LegendItem>
      </LegendContainer>
    </ViewerContainer>
  );
}

export default XRayViewer;
