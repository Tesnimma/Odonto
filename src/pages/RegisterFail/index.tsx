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

export default function RegisterFailPage() {
  const { t } = useTranslation();

  return (
    <StatusWrapper>
      <StatusCard>
        <StatusIcon $variant="error">!</StatusIcon>
        <StatusTitle>{t("billing.registerFail.title")}</StatusTitle>
        <StatusMessage>{t("billing.registerFail.message")}</StatusMessage>
        <PrimaryLink to={ROUTES.REGISTER}>
          {t("billing.registerFail.backToRegister")}
        </PrimaryLink>
      </StatusCard>
    </StatusWrapper>
  );
}
