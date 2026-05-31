import { useTranslation } from "react-i18next";
import { ROUTES } from "../../config/constants/routes";
import {
  StatusWrapper,
  StatusCard,
  StatusIcon,
  StatusTitle,
  StatusMessage,
  PrimaryLink,
} from "../../features/billing/components/BillingStatus.styles";

export default function BillingFailPage() {
  const { t } = useTranslation();

  return (
    <StatusWrapper>
      <StatusCard>
        <StatusIcon $variant="error">!</StatusIcon>
        <StatusTitle>{t("billing.billingFail.title")}</StatusTitle>
        <StatusMessage>{t("billing.billingFail.message")}</StatusMessage>
        <PrimaryLink to={ROUTES.SUBSCRIBE}>
          {t("billing.billingFail.backToSubscribe")}
        </PrimaryLink>
      </StatusCard>
    </StatusWrapper>
  );
}
