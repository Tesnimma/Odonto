import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../../context/AuthContext";
import { useVerifyRegistrationMutation } from "../../../../redux/api/billingApi";
import { ROUTES, DASHBOARD_ROUTES } from "../../../../config/constants/routes";
import CustomButton from "../../../../components/CustomButton/CustomButton";
import {
  StatusWrapper,
  StatusCard,
  Spinner,
  StatusIcon,
  StatusTitle,
  StatusMessage,
  SecondaryLink,
} from "../BillingStatus.styles";

const POLL_INTERVAL_MS = 2000;
const MAX_ATTEMPTS = 15; // ~30s

type FlowState = "confirming" | "failed";

export default function RegisterSuccessFeature() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setSession } = useAuth();
  const [verifyRegistration] = useVerifyRegistrationMutation();

  const paymentRef = searchParams.get("payment_ref");
  const [state, setState] = useState<FlowState>(
    paymentRef ? "confirming" : "failed",
  );
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    if (!paymentRef) return;

    let cancelled = false;
    let attempts = 0;
    let timer: ReturnType<typeof setTimeout>;

    const poll = async () => {
      try {
        const result = await verifyRegistration({ paymentRef }).unwrap();
        if (cancelled) return;

        if ("token" in result) {
          setSession(result.token, result.user);
          navigate(`${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.HOME}`, {
            replace: true,
          });
          return;
        }

        if (result.status === "failed") {
          setState("failed");
          return;
        }
      } catch {
        if (cancelled) return;
      }

      attempts += 1;
      if (attempts >= MAX_ATTEMPTS) {
        setState("failed");
        return;
      }
      timer = setTimeout(poll, POLL_INTERVAL_MS);
    };

    poll();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [paymentRef, retryKey, verifyRegistration, setSession, navigate]);

  if (state === "failed") {
    return (
      <StatusWrapper>
        <StatusCard>
          <StatusIcon $variant="error">!</StatusIcon>
          <StatusTitle>{t("billing.registerSuccess.failedTitle")}</StatusTitle>
          <StatusMessage>
            {t("billing.registerSuccess.failedMessage")}
          </StatusMessage>
          {paymentRef && (
            <CustomButton
              fullWidth={false}
              onClick={() => {
                setState("confirming");
                setRetryKey((key) => key + 1);
              }}
            >
              {t("billing.registerSuccess.retry")}
            </CustomButton>
          )}
          <SecondaryLink to={ROUTES.REGISTER}>
            {t("billing.registerSuccess.backToRegister")}
          </SecondaryLink>
        </StatusCard>
      </StatusWrapper>
    );
  }

  return (
    <StatusWrapper>
      <StatusCard>
        <Spinner />
        <StatusTitle>{t("billing.registerSuccess.confirmingTitle")}</StatusTitle>
        <StatusMessage>
          {t("billing.registerSuccess.confirmingMessage")}
        </StatusMessage>
      </StatusCard>
    </StatusWrapper>
  );
}
