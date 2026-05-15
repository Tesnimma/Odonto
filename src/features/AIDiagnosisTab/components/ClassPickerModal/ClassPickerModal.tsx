import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FINDING_CLASSES,
  type FindingClass,
} from "../../../../types/feedback.types";
import {
  Overlay,
  Dialog,
  Title,
  Subtitle,
  ClassGrid,
  ClassButton,
  Actions,
  SecondaryButton,
  PrimaryButton,
} from "./ClassPickerModal.styles";

interface ClassPickerModalProps {
  open: boolean;
  onConfirm: (selectedClass: FindingClass) => void;
  onCancel: () => void;
}

function ClassPickerModal({ open, onConfirm, onCancel }: ClassPickerModalProps) {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<FindingClass | null>(null);

  if (!open) return null;

  const handleConfirm = () => {
    if (!selected) return;
    onConfirm(selected);
    setSelected(null);
  };

  const handleCancel = () => {
    setSelected(null);
    onCancel();
  };

  return (
    <Overlay onClick={handleCancel}>
      <Dialog onClick={(event) => event.stopPropagation()}>
        <Title>{t("diagnosis.feedback.classPicker.title")}</Title>
        <Subtitle>{t("diagnosis.feedback.classPicker.subtitle")}</Subtitle>
        <ClassGrid>
          {FINDING_CLASSES.map((cls) => (
            <ClassButton
              key={cls}
              type="button"
              $selected={selected === cls}
              onClick={() => setSelected(cls)}
            >
              {t(`diagnosis.feedback.classPicker.classes.${cls}`)}
            </ClassButton>
          ))}
        </ClassGrid>
        <Actions>
          <SecondaryButton type="button" onClick={handleCancel}>
            {t("diagnosis.feedback.classPicker.cancel")}
          </SecondaryButton>
          <PrimaryButton
            type="button"
            onClick={handleConfirm}
            disabled={!selected}
          >
            {t("diagnosis.feedback.classPicker.confirm")}
          </PrimaryButton>
        </Actions>
      </Dialog>
    </Overlay>
  );
}

export default ClassPickerModal;
