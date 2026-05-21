import { useTranslation } from "react-i18next";
import { RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import type { PointerEvent, SyntheticEvent } from "react";
import { useEffect, useRef, useState } from "react";
import type { Finding } from "../../../../types/diagnosis.types";
import type { FeedbackAnnotation } from "../../../../types/feedback.types";
import FindingBox from "../FindingBox/FindingBox";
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
  DrawPreviewRect,
  ManualAnnotationGroup,
  ManualAnnotationRect,
  ManualLabelBackground,
  ManualLabelText,
  ManualRemoveCircle,
  ManualRemoveText,
  FeedbackOverlayRect,
  CropRect,
  CropHandle,
  DrawHintBanner,
  DrawActionsBar,
  DrawActionButton,
} from "./XRayViewer.styles";

interface NormalizedBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface ViewBoxRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface XRayViewerProps {
  findings: Finding[];
  selectedFindingId?: number | null;
  onSelectFinding: (findingId: number) => void;
  imageUrl?: string;
  onImageLoad?: (width: number, height: number) => void;
  drawMode?: boolean;
  onCloseDrawMode?: () => void;
  onBoxDrawn?: (bbox: NormalizedBox) => void;
  manualAnnotations?: FeedbackAnnotation[];
  feedbackAnnotations?: FeedbackAnnotation[];
  onRemoveManualAnnotation?: (annotationId: string) => void;
}

type DragKind = "draw" | "move" | "nw" | "ne" | "sw" | "se";

interface DragState {
  pointerId: number;
  kind: DragKind;
  startX: number;
  startY: number;
  startRect: ViewBoxRect;
}

function XRayViewer({
  findings,
  selectedFindingId,
  onSelectFinding,
  imageUrl,
  onImageLoad,
  drawMode = false,
  onCloseDrawMode,
  onBoxDrawn,
  manualAnnotations = [],
  feedbackAnnotations = [],
  onRemoveManualAnnotation,
}: XRayViewerProps) {
  const { t } = useTranslation();
  const [viewBox, setViewBox] = useState("0 0 450 350");
  const [viewBoxDims, setViewBoxDims] = useState({ width: 450, height: 350 });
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
  const [viewLightboxOpen, setViewLightboxOpen] = useState(false);
  const [drawRect, setDrawRect] = useState<ViewBoxRect | null>(null);
  const [drawDrag, setDrawDrag] = useState<DragState | null>(null);
  const drawSvgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!drawMode) {
      setDrawRect(null);
      setDrawDrag(null);
    }
  }, [drawMode]);

  const handleImageLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    setViewBox(`0 0 ${img.naturalWidth} ${img.naturalHeight}`);
    setViewBoxDims({ width: img.naturalWidth, height: img.naturalHeight });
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

  const openViewLightbox = () => {
    if (!imageUrl || wasDragged || drawMode) return;
    setViewLightboxOpen(true);
  };

  const screenToViewBox = (
    svg: SVGSVGElement,
    clientX: number,
    clientY: number,
  ) => {
    const point = svg.createSVGPoint();
    point.x = clientX;
    point.y = clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    return point.matrixTransform(ctm.inverse());
  };

  const clampRect = (rect: ViewBoxRect): ViewBoxRect => {
    const w = Math.max(0, Math.min(rect.width, viewBoxDims.width));
    const h = Math.max(0, Math.min(rect.height, viewBoxDims.height));
    const x = Math.max(0, Math.min(rect.x, viewBoxDims.width - w));
    const y = Math.max(0, Math.min(rect.y, viewBoxDims.height - h));
    return { x, y, width: w, height: h };
  };

  const handleDrawSvgPointerDown = (event: PointerEvent<SVGSVGElement>) => {
    if (!drawMode || drawRect) return;
    const svg = drawSvgRef.current;
    if (!svg) return;
    const local = screenToViewBox(svg, event.clientX, event.clientY);
    if (!local) return;
    svg.setPointerCapture(event.pointerId);
    const startRect = { x: local.x, y: local.y, width: 0, height: 0 };
    setDrawDrag({
      pointerId: event.pointerId,
      kind: "draw",
      startX: local.x,
      startY: local.y,
      startRect,
    });
    setDrawRect(startRect);
  };

  const beginHandleDrag = (
    event: PointerEvent<SVGRectElement>,
    kind: DragKind,
  ) => {
    if (!drawMode || !drawRect) return;
    event.stopPropagation();
    const svg = drawSvgRef.current;
    if (!svg) return;
    const local = screenToViewBox(svg, event.clientX, event.clientY);
    if (!local) return;
    svg.setPointerCapture(event.pointerId);
    setDrawDrag({
      pointerId: event.pointerId,
      kind,
      startX: local.x,
      startY: local.y,
      startRect: drawRect,
    });
  };

  const handleDrawSvgPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    if (!drawDrag || drawDrag.pointerId !== event.pointerId) return;
    const svg = drawSvgRef.current;
    if (!svg) return;
    const local = screenToViewBox(svg, event.clientX, event.clientY);
    if (!local) return;

    const dx = local.x - drawDrag.startX;
    const dy = local.y - drawDrag.startY;
    const base = drawDrag.startRect;
    let next: ViewBoxRect;

    if (drawDrag.kind === "draw") {
      const x = Math.min(drawDrag.startX, local.x);
      const y = Math.min(drawDrag.startY, local.y);
      const width = Math.abs(local.x - drawDrag.startX);
      const height = Math.abs(local.y - drawDrag.startY);
      next = { x, y, width, height };
    } else if (drawDrag.kind === "move") {
      next = {
        x: base.x + dx,
        y: base.y + dy,
        width: base.width,
        height: base.height,
      };
    } else {
      let { x, y, width, height } = base;
      const right = x + width;
      const bottom = y + height;
      if (drawDrag.kind === "nw") {
        x = base.x + dx;
        y = base.y + dy;
        width = right - x;
        height = bottom - y;
      } else if (drawDrag.kind === "ne") {
        y = base.y + dy;
        width = base.width + dx;
        height = bottom - y;
      } else if (drawDrag.kind === "sw") {
        x = base.x + dx;
        width = right - x;
        height = base.height + dy;
      } else {
        width = base.width + dx;
        height = base.height + dy;
      }
      if (width < 0) {
        x = x + width;
        width = -width;
      }
      if (height < 0) {
        y = y + height;
        height = -height;
      }
      next = { x, y, width, height };
    }

    setDrawRect(clampRect(next));
  };

  const handleDrawSvgPointerUp = (event: PointerEvent<SVGSVGElement>) => {
    if (!drawDrag || drawDrag.pointerId !== event.pointerId) return;
    const svg = drawSvgRef.current;
    if (svg) {
      try {
        svg.releasePointerCapture(event.pointerId);
      } catch {
        // ignore
      }
    }
    if (drawDrag.kind === "draw" && drawRect) {
      if (
        drawRect.width / viewBoxDims.width < 0.01 ||
        drawRect.height / viewBoxDims.height < 0.01
      ) {
        setDrawRect(null);
      }
    }
    setDrawDrag(null);
  };

  const confirmCrop = () => {
    if (!drawRect || viewBoxDims.width <= 0 || viewBoxDims.height <= 0) return;
    const normalized: NormalizedBox = {
      x: drawRect.x / viewBoxDims.width,
      y: drawRect.y / viewBoxDims.height,
      width: drawRect.width / viewBoxDims.width,
      height: drawRect.height / viewBoxDims.height,
    };
    setDrawRect(null);
    setDrawDrag(null);
    onBoxDrawn?.(normalized);
  };

  const cancelCrop = () => {
    setDrawRect(null);
    setDrawDrag(null);
  };

  const handleDrawClose = () => {
    setDrawRect(null);
    setDrawDrag(null);
    onCloseDrawMode?.();
  };

  const rejectedFindingIds = new Set(
    feedbackAnnotations
      .filter((a) => a.type === "rejected" && a.findingId !== undefined)
      .map((a) => a.findingId as number),
  );

  const visibleFindings = findings.filter((f) => !rejectedFindingIds.has(f.id));

  const inlineFeedbackOverlays = feedbackAnnotations
    .filter(
      (annotation) =>
        annotation.type === "approved" && annotation.findingId !== undefined,
    )
    .map((annotation) => {
      const finding = findings.find((f) => f.id === annotation.findingId);
      if (!finding) return null;
      return (
        <FeedbackOverlayRect
          key={annotation.tempId}
          $type="approved"
          x={finding.bbox.x}
          y={finding.bbox.y}
          width={finding.bbox.width}
          height={finding.bbox.height}
          rx={2}
        />
      );
    });

  const renderManualAnnotations = () =>
    manualAnnotations.map((annotation) => {
      const x = annotation.bbox.x * viewBoxDims.width;
      const y = annotation.bbox.y * viewBoxDims.height;
      const width = annotation.bbox.width * viewBoxDims.width;
      const height = annotation.bbox.height * viewBoxDims.height;
      const translated = t(
        `diagnosis.feedback.classPicker.classes.${annotation.className}`,
        { defaultValue: annotation.className },
      );
      const labelHeight = 40;
      const labelWidth = Math.max(100, translated.length * 17);
      const labelX = x + width / 2 - labelWidth / 2;
      const labelY = Math.max(10, y - labelHeight - 4);
      const textX = labelX + labelWidth / 2;
      const textY = labelY + labelHeight / 2 + 7;
      const removeX = labelX + labelWidth - 6;
      const removeY = labelY + 6;
      return (
        <ManualAnnotationGroup key={annotation.tempId}>
          <ManualLabelBackground
            x={labelX}
            y={labelY}
            width={labelWidth}
            height={labelHeight}
            rx={4}
          />
          <ManualLabelText x={textX} y={textY} textAnchor="middle">
            {translated}
          </ManualLabelText>
          <ManualAnnotationRect x={x} y={y} width={width} height={height} rx={2} />
          {onRemoveManualAnnotation && (
            <g
              role="button"
              tabIndex={0}
              aria-label={t("diagnosis.feedback.annotation.remove")}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation();
                onRemoveManualAnnotation(annotation.tempId);
              }}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                event.stopPropagation();
                onRemoveManualAnnotation(annotation.tempId);
              }}
            >
              <title>{t("diagnosis.feedback.annotation.remove")}</title>
              <ManualRemoveCircle cx={removeX} cy={removeY} r={15} />
              <ManualRemoveText
                x={removeX}
                y={removeY + 5}
                textAnchor="middle"
              >
                x
              </ManualRemoveText>
            </g>
          )}
        </ManualAnnotationGroup>
      );
    });

  const handleSize = Math.max(viewBoxDims.width, viewBoxDims.height) * 0.012;
  const inCropping = drawRect !== null && drawDrag?.kind !== "draw";

  return (
    <ViewerContainer>
      <ImageContainer>
        <ZoomStage
          $isPannable={zoom > 1}
          $isDragging={Boolean(dragStart)}
          $panX={pan.x}
          $panY={pan.y}
          $zoom={zoom}
          onClick={openViewLightbox}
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
          <SvgOverlay viewBox={viewBox} preserveAspectRatio="xMidYMid meet">
            {visibleFindings.map((finding) => (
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
            {inlineFeedbackOverlays}
            {renderManualAnnotations()}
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

      {imageUrl && viewLightboxOpen && !drawMode && (
        <LightboxOverlay onClick={() => setViewLightboxOpen(false)}>
          <LightboxClose
            type="button"
            onClick={() => setViewLightboxOpen(false)}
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
            <SvgOverlay viewBox={viewBox} preserveAspectRatio="xMidYMid meet">
              {visibleFindings.map((finding) => (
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
              {inlineFeedbackOverlays}
              {renderManualAnnotations()}
            </SvgOverlay>
          </LightboxFrame>
        </LightboxOverlay>
      )}

      {imageUrl && drawMode && (
        <LightboxOverlay>
          <LightboxClose
            type="button"
            onClick={handleDrawClose}
            aria-label={t("diagnosis.viewer.closeFullscreen")}
            title={t("diagnosis.viewer.closeFullscreen")}
          >
            <X size={24} />
          </LightboxClose>
          <DrawHintBanner>
            {inCropping
              ? t("diagnosis.feedback.cropping.hint")
              : t("diagnosis.feedback.drawing.hint")}
          </DrawHintBanner>
          <LightboxFrame onClick={(event) => event.stopPropagation()}>
            <LightboxImage
              src={imageUrl}
              alt={t("diagnosis.viewer.imageAlt")}
            />
            <SvgOverlay
              ref={drawSvgRef}
              viewBox={viewBox}
              preserveAspectRatio="xMidYMid meet"
              $drawMode
              onPointerDown={handleDrawSvgPointerDown}
              onPointerMove={handleDrawSvgPointerMove}
              onPointerUp={handleDrawSvgPointerUp}
              onPointerCancel={handleDrawSvgPointerUp}
            >
              <g style={{ pointerEvents: "none" }}>
                {visibleFindings.map((finding) => (
                  <FindingBox
                    key={finding.id}
                    finding={finding}
                    isSelected={false}
                    onClick={() => undefined}
                  />
                ))}
                {inlineFeedbackOverlays}
                {renderManualAnnotations()}
              </g>
              {drawRect && drawDrag?.kind === "draw" && (
                <DrawPreviewRect
                  x={drawRect.x}
                  y={drawRect.y}
                  width={drawRect.width}
                  height={drawRect.height}
                  rx={2}
                />
              )}
              {drawRect && drawDrag?.kind !== "draw" && (
                <>
                  <CropRect
                    x={drawRect.x}
                    y={drawRect.y}
                    width={drawRect.width}
                    height={drawRect.height}
                    rx={2}
                    onPointerDown={(event) => beginHandleDrag(event, "move")}
                  />
                  {(["nw", "ne", "sw", "se"] as const).map((kind) => {
                    const hx =
                      (kind === "nw" || kind === "sw"
                        ? drawRect.x
                        : drawRect.x + drawRect.width) -
                      handleSize / 2;
                    const hy =
                      (kind === "nw" || kind === "ne"
                        ? drawRect.y
                        : drawRect.y + drawRect.height) -
                      handleSize / 2;
                    return (
                      <CropHandle
                        key={kind}
                        x={hx}
                        y={hy}
                        width={handleSize}
                        height={handleSize}
                        rx={2}
                        onPointerDown={(event) => beginHandleDrag(event, kind)}
                        style={{
                          cursor:
                            kind === "nw" || kind === "se"
                              ? "nwse-resize"
                              : "nesw-resize",
                        }}
                      />
                    );
                  })}
                </>
              )}
            </SvgOverlay>
          </LightboxFrame>
          {inCropping && (
            <DrawActionsBar>
              <DrawActionButton type="button" onClick={cancelCrop}>
                {t("diagnosis.feedback.cropping.cancel")}
              </DrawActionButton>
              <DrawActionButton type="button" $primary onClick={confirmCrop}>
                {t("diagnosis.feedback.cropping.continue")}
              </DrawActionButton>
            </DrawActionsBar>
          )}
        </LightboxOverlay>
      )}
    </ViewerContainer>
  );
}

export default XRayViewer;
