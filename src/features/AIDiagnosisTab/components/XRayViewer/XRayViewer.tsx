import { useTranslation } from "react-i18next";
import { RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import type { PointerEvent, SyntheticEvent } from "react";
import type { Finding } from "../../../../types/diagnosis.types";
import FindingBox from "../FindingBox/FindingBox";
import { useState } from "react";
import {
  ViewerContainer,
  ImageContainer,
  LightboxClose,
  LightboxFrame,
  LightboxImage,
  LightboxOverlay,
  ZoomControls,
  ZoomControlButton,
  ZoomStage,
  PlaceholderImage,
  SvgOverlay,
  XrayImage,
} from "./XRayViewer.styles";

interface XRayViewerProps {
  findings: Finding[];
  selectedFindingId?: number | null;
  onSelectFinding: (findingId: number) => void;
  imageUrl?: string;
  onImageLoad?: (width: number, height: number) => void;
}


function XRayViewer({ findings, selectedFindingId, onSelectFinding, imageUrl, onImageLoad }: XRayViewerProps) {
  const { t } = useTranslation();
  const [viewBox, setViewBox] = useState("0 0 450 350");
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState<{
    pointerId: number;
    x: number;
    y: number;
    panX: number;
    panY: number;
  } | null>(null);
  const [wasDragged, setWasDragged] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleImageLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    setViewBox(`0 0 ${img.naturalWidth} ${img.naturalHeight}`);
    onImageLoad?.(img.naturalWidth, img.naturalHeight);
  };

  const zoomIn = () => {
    setZoom((currentZoom) => Math.min(currentZoom + 0.25, 3));
  };

  const zoomOut = () => {
    setZoom((currentZoom) => {
      const nextZoom = Math.max(currentZoom - 0.25, 1);
      if (nextZoom === 1) {
        setPan({ x: 0, y: 0 });
        setWasDragged(false);
      }
      return nextZoom;
    });
  };

  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setWasDragged(false);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setWasDragged(false);
    if (zoom <= 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragStart({
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      panX: pan.x,
      panY: pan.y,
    });
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragStart || dragStart.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - dragStart.x;
    const deltaY = event.clientY - dragStart.y;

    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
      setWasDragged(true);
    }

    setPan({
      x: dragStart.panX + deltaX,
      y: dragStart.panY + deltaY,
    });
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStart?.pointerId === event.pointerId) {
      event.currentTarget.releasePointerCapture(event.pointerId);
      setDragStart(null);
    }
  };

  const openLightbox = () => {
    if (!imageUrl || wasDragged) return;
    setLightboxOpen(true);
  };

  return (
    <ViewerContainer>
      <ImageContainer>
        <ZoomStage
          $isPannable={zoom > 1}
          $isDragging={Boolean(dragStart)}
          $panX={pan.x}
          $panY={pan.y}
          $zoom={zoom}
          onClick={openLightbox}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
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
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectFinding(finding.id);
                }}
              />
            ))}
          </SvgOverlay>
        </ZoomStage>
        {imageUrl && (
          <ZoomControls>
            <ZoomControlButton
              type="button"
              onClick={zoomOut}
              disabled={zoom <= 1}
              aria-label={t("diagnosis.viewer.zoomOut")}
              title={t("diagnosis.viewer.zoomOut")}
            >
              <ZoomOut size={16} />
            </ZoomControlButton>
            <ZoomControlButton
              type="button"
              onClick={resetZoom}
              disabled={zoom === 1}
              aria-label={t("diagnosis.viewer.resetZoom")}
              title={t("diagnosis.viewer.resetZoom")}
            >
              <RotateCcw size={16} />
            </ZoomControlButton>
            <ZoomControlButton
              type="button"
              onClick={zoomIn}
              disabled={zoom >= 3}
              aria-label={t("diagnosis.viewer.zoomIn")}
              title={t("diagnosis.viewer.zoomIn")}
            >
              <ZoomIn size={16} />
            </ZoomControlButton>
          </ZoomControls>
        )}
      </ImageContainer>
      {imageUrl && lightboxOpen && (
        <LightboxOverlay onClick={() => setLightboxOpen(false)}>
          <LightboxClose
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label={t("diagnosis.viewer.closeFullscreen")}
            title={t("diagnosis.viewer.closeFullscreen")}
          >
            <X size={24} />
          </LightboxClose>
          <LightboxFrame onClick={(event) => event.stopPropagation()}>
            <LightboxImage
              src={imageUrl}
              alt={t("diagnosis.viewer.imageAlt")}
            />
            <SvgOverlay
              viewBox={viewBox}
              preserveAspectRatio="xMidYMid meet"
            >
              {findings.map((finding) => (
                <FindingBox
                  key={finding.id}
                  finding={finding}
                  isSelected={selectedFindingId === finding.id}
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelectFinding(finding.id);
                  }}
                />
              ))}
            </SvgOverlay>
          </LightboxFrame>
        </LightboxOverlay>
      )}
      {/* legend unchanged */}
    </ViewerContainer>
  );
}

export default XRayViewer;
