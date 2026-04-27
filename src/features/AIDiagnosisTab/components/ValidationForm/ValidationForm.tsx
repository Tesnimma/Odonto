import { useTranslation } from "react-i18next";
import {
  FormContainer,
  FormTitle,
  NotesTextarea,
} from "./ValidationForm.styles";

interface ValidationFormProps {
  feedback: string;
  onFeedbackChange: (feedback: string) => void;
}

function ValidationForm({ feedback, onFeedbackChange }: ValidationFormProps) {
  const { t } = useTranslation();

  return (
    <FormContainer>
      <FormTitle>{t("diagnosis.validation.feedbackTitle")}</FormTitle>

      <div>
        
        <NotesTextarea
          id="validation-notes"
          placeholder={t("diagnosis.validation.notesPlaceholder")}
          value={feedback}
          onChange={(e) => onFeedbackChange(e.target.value)}
        />
      </div>
    </FormContainer>
  );
}

export default ValidationForm;
