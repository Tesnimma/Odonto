import { useTranslation } from "react-i18next";
import { Pencil, Send } from "lucide-react";
import {
  ToolbarRow,
  LeftGroup,
  RightGroup,
  DrawButton,
  CounterBadge,
  SubmitButton,
  Spinner,
} from "./FeedbackToolbar.styles";

interface FeedbackToolbarProps {
  onOpenDrawMode: () => void;
  annotationCount: number;
  onSubmit: () => void;
  isSubmitting: boolean;
}

function FeedbackToolbar({
  onOpenDrawMode,
  annotationCount,
  onSubmit,
  isSubmitting,
}: FeedbackToolbarProps) {
  const { t } = useTranslation();

  return (
    <ToolbarRow>
      <LeftGroup>
        <DrawButton type="button" onClick={onOpenDrawMode}>
          <Pencil size={14} />
          {t("diagnosis.feedback.toolbar.drawMode")}
        </DrawButton>
        <CounterBadge>
          {t("diagnosis.feedback.toolbar.annotationCount", {
            count: annotationCount,
          })}
        </CounterBadge>
      </LeftGroup>
      <RightGroup>
        <SubmitButton
          type="button"
          onClick={onSubmit}
          disabled={annotationCount === 0 || isSubmitting}
        >
          {isSubmitting ? <Spinner /> : <Send size={14} />}
          {isSubmitting
            ? t("diagnosis.feedback.toolbar.submitting")
            : t("diagnosis.feedback.toolbar.submit")}
        </SubmitButton>
      </RightGroup>
    </ToolbarRow>
  );
}

export default FeedbackToolbar;
