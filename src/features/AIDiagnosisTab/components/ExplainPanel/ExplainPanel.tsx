import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AlertCircle, RotateCcw, X } from "lucide-react";
import type { Finding } from "../../../../types/diagnosis.types";
import { AI_SERVICE_BASE_URL } from "../../../../config/constants/aiService";
import {
  Body,
  Caption,
  CloseButton,
  ConfidenceBlock,
  ConfidenceFill,
  ConfidenceHeader,
  ConfidenceTrack,
  ConfidenceValue,
  ErrorBox,
  ErrorText,
  Explanation,
  ExplanationBlock,
  Header,
  HeatmapImage,
  Panel,
  RetryButton,
  SectionLabel,
  Skeleton,
  Subtitle,
  Title,
  TitleGroup,
} from "./ExplainPanel.styles";

interface ExplainPanelProps {
  finding: Finding | null;
  imageUrl?: string;
  onClose: () => void;
}

type RequestStatus = "loading" | "success" | "error";

interface ExplainResponse {
  heatmap_base64?: string;
  success?: boolean;
}

function toStoragePath(url: string): string {
  try {
    const { pathname } = new URL(url, window.location.origin);
    const marker = "/storage/";
    const index = pathname.indexOf(marker);
    return index >= 0
      ? pathname.slice(index + marker.length)
      : pathname.replace(/^\/+/, "");
  } catch {
    return url;
  }
}

function ExplainPanel({ finding, imageUrl, onClose }: ExplainPanelProps) {
  const { t } = useTranslation();
  const [status, setStatus] = useState<RequestStatus>("loading");
  const [heatmap, setHeatmap] = useState<string | null>(null);
  const [retryNonce, setRetryNonce] = useState(0);

  useEffect(() => {
    if (!finding || !imageUrl) return;

    const controller = new AbortController();
    let active = true;
    setStatus("loading");
    setHeatmap(null);

    const requestExplanation = async () => {
      try {
        const response = await fetch(`${AI_SERVICE_BASE_URL}/explain`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image_path: toStoragePath(imageUrl),
            x1: finding.bbox.x,
            y1: finding.bbox.y,
            x2: finding.bbox.x + finding.bbox.width,
            y2: finding.bbox.y + finding.bbox.height,
          }),
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Explain request failed (${response.status})`);
        }

        const data = (await response.json()) as ExplainResponse;
        if (!data.heatmap_base64) {
          throw new Error("Response did not include a heatmap");
        }

        if (!active) return;
        setHeatmap(data.heatmap_base64);
        setStatus("success");
      } catch {
        if (!active || controller.signal.aborted) return;
        setStatus("error");
      }
    };

    void requestExplanation();

    return () => {
      active = false;
      controller.abort();
    };
  }, [finding, imageUrl, retryNonce]);

  if (!finding) return null;

  const { severity } = finding;
  const className = t(`diagnosis.findings.${finding.findingKey}.name`, {
    defaultValue: finding.findingKey,
  });
  const confidencePct = Math.round(finding.confidence * 100);
  const explanation = t(`diagnosis.explain.explanations.${finding.findingKey}`, {
    defaultValue: "",
  });

  return (
    <Panel
      $severity={severity}
      role="complementary"
      aria-label={t("diagnosis.explain.title")}
    >
      <Header>
        <TitleGroup>
          <Title $severity={severity}>{className}</Title>
          <Subtitle>{t("diagnosis.explain.title")}</Subtitle>
        </TitleGroup>
        <CloseButton
          type="button"
          onClick={onClose}
          aria-label={t("diagnosis.explain.close")}
          title={t("diagnosis.explain.close")}
        >
          <X size={18} />
        </CloseButton>
      </Header>

      <Body>
        <ConfidenceBlock>
          <ConfidenceHeader>
            <span>{t("diagnosis.explain.confidence")}</span>
            <ConfidenceValue $severity={severity}>
              {confidencePct}%
            </ConfidenceValue>
          </ConfidenceHeader>
          <ConfidenceTrack
            role="progressbar"
            aria-valuenow={confidencePct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <ConfidenceFill $severity={severity} $pct={confidencePct} />
          </ConfidenceTrack>
        </ConfidenceBlock>

        {status === "loading" && (
          <>
            <Skeleton $h={260} aria-label={t("diagnosis.explain.loading")} />
            <Skeleton $h={14} />
            <Skeleton $h={14} />
          </>
        )}

        {status === "success" && heatmap && (
          <>
            <HeatmapImage
              src={`data:image/png;base64,${heatmap}`}
              alt={t("diagnosis.explain.heatmapAlt")}
            />
            <Caption>{t("diagnosis.explain.caption")}</Caption>
            {explanation && (
              <ExplanationBlock>
                <SectionLabel>
                  {t("diagnosis.explain.whatThisMeans")}
                </SectionLabel>
                <Explanation>{explanation}</Explanation>
              </ExplanationBlock>
            )}
          </>
        )}

        {status === "error" && (
          <ErrorBox role="alert">
            <ErrorText>
              <AlertCircle size={16} />
              {t("diagnosis.explain.error")}
            </ErrorText>
            <RetryButton
              type="button"
              onClick={() => setRetryNonce((nonce) => nonce + 1)}
            >
              <RotateCcw size={14} />
              {t("diagnosis.explain.retry")}
            </RetryButton>
          </ErrorBox>
        )}
      </Body>
    </Panel>
  );
}

export default ExplainPanel;
