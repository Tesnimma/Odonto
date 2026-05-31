import { useTranslation } from "react-i18next";
import {
  StatusWrapper,
  StatusCard,
  StatusIcon,
  StatusTitle,
  StatusMessage,
} from "../../features/billing/components/BillingStatus.styles";

// Shown to assistants when the dentist's subscription has lapsed (402).
// No payment action is offered — only dentists can renew.
export default function BillingLockedPage() {
  const { t } = useTranslation();

  return (
    <StatusWrapper>
      <StatusCard>
        <StatusIcon $variant="error">!</StatusIcon>
        <StatusTitle>{t("billing.locked.title")}</StatusTitle>
        <StatusMessage>{t("billing.locked.message")}</StatusMessage>
      </StatusCard>
    </StatusWrapper>
  );
}
