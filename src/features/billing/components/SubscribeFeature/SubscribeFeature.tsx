import { useState } from "react";
import { useTranslation } from "react-i18next";
import PlanSelector from "../PlanSelector/PlanSelector";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import { useCheckoutMutation } from "../../../../redux/api/billingApi";
import { getErrorMessage } from "../../../../utils/helpers/errorHandler";
import type { PlanKey } from "../../../../types/billing.types";
import {
  Wrapper,
  Card,
  Header,
  Title,
  Subtitle,
  ErrorText,
} from "./SubscribeFeature.styles";

export default function SubscribeFeature() {
  const { t } = useTranslation();
  const [plan, setPlan] = useState<PlanKey | undefined>(undefined);
  const [serverError, setServerError] = useState<string>("");
  const [checkout, { isLoading }] = useCheckoutMutation();

  const onSubscribe = async () => {
    if (!plan) {
      setServerError(t("validation.planRequired"));
      return;
    }
    setServerError("");
    try {
      const { url } = await checkout({ plan }).unwrap();
      // Redirect to the Konnect hosted checkout.
      window.location.assign(url);
    } catch (err) {
      setServerError(t(getErrorMessage(err)));
    }
  };

  return (
    <Wrapper>
      <Card>
        <Header>
          <Title>{t("billing.subscribe.title")}</Title>
          <Subtitle>{t("billing.subscribe.subtitle")}</Subtitle>
        </Header>

        <PlanSelector value={plan} onChange={setPlan} />

        {serverError && <ErrorText>{serverError}</ErrorText>}

        <CustomButton
          loading={isLoading}
          loadingText={t("billing.subscribe.redirecting")}
          onClick={onSubscribe}
        >
          {t("billing.subscribe.submit")}
        </CustomButton>
      </Card>
    </Wrapper>
  );
}
