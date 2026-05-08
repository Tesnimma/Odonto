import { useTranslation } from "react-i18next";
import type { Finding } from "../../../../types/diagnosis.types";
import FindingBox from "../FindingBox/FindingBox";
import { useState } from "react";
import {
  ViewerContainer,
  ImageContainer,
  PlaceholderImage,
  SvgOverlay,
  XrayImage,
} from "./XRayViewer.styles";

interface XRayViewerProps {
  findings: Finding[];
  selectedFindingId?: number | null;
  onSelectFinding: (findingId: number) => void;
  imageUrl?: string;
}


function XRayViewer({ findings, selectedFindingId, onSelectFinding, imageUrl }: XRayViewerProps) {
  const { t } = useTranslation();
  const [viewBox, setViewBox] = useState("0 0 450 350");

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    setViewBox(`0 0 ${img.naturalWidth} ${img.naturalHeight}`);
  };

  return (
    <ViewerContainer>
      <ImageContainer>
        {!imageUrl && <PlaceholderImage />}
        {imageUrl && (
          <XrayImage
            src={imageUrl}
            alt={t("diagnosis.viewer.imageAlt")}
            onLoad={handleImageLoad}
          />
        )}
        <SvgOverlay
          viewBox={viewBox}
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
      {/* legend unchanged */}
    </ViewerContainer>
  );
}

export default XRayViewer;
