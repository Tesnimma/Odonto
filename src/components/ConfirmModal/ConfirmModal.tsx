import { useEffect } from "react";
import { Trash2 } from "lucide-react";
import CustomButton from "../CustomButton/CustomButton";
import {
  Overlay,
  Container,
  IconWrapper,
  Title,
  Message,
  Footer,
} from "./ConfirmModal.styles";

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = "Delete",
  cancelText = "Cancel",
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    if (isOpen) document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <Overlay onClick={onCancel}>
      <Container onClick={(e) => e.stopPropagation()}>
        <IconWrapper>
          <Trash2 size={24} />
        </IconWrapper>
        <Title>{title}</Title>
        <Message>{message}</Message>
        <Footer>
          <CustomButton
            variant="outline"
            size="sm"
            fullWidth={false}
            onClick={onCancel}
            disabled={loading}
          >
            {cancelText}
          </CustomButton>
          <CustomButton
            variant="danger"
            size="sm"
            fullWidth={false}
            onClick={onConfirm}
            loading={loading}
            loadingText="Deleting..."
          >
            {confirmText}
          </CustomButton>
        </Footer>
      </Container>
    </Overlay>
  );
}

export default ConfirmModal;
