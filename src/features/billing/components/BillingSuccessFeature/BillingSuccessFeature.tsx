import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  useVerifyRenewalMutation,
  useLazyGetStatusQuery,
} from "../../../../redux/api/billingApi";
import { ROUTES, DASHBOARD_ROUTES } from "../../../../config/constants/routes";
import {
  StatusWrapper,
  StatusCard,
  Spinner,
  StatusIcon,
  StatusTitle,
  StatusMessage,
  PrimaryLink,
} from "../BillingStatus.styles";

const POLL_INTERVAL_MS = 2000;
const MAX_ATTEMPTS = 15; // ~30s

type FlowState = "confirming" | "failed";

export default function BillingSuccessFeature() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [verifyRenewal] = useVerifyRenewalMutation();
  const [getStatus] = useLazyGetStatusQuery();

  const paymentRef = searchParams.get("payment_ref");
  const [state, setState] = useState<FlowState>(
    paymentRef ? "confirming" : "failed",
  );

  useEffect(() => {
    if (!paymentRef) return;

    let cancelled = false;
    let attempts = 0;
    let timer: ReturnType<typeof setTimeout>;

    const poll = async () => {
      try {
        const status = await getStatus().unwrap();
        if (cancelled) return;
        if (status.active) {
          navigate(`${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.HOME}`, {
            replace: true,
          });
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

    const run = async () => {
      try {
        await verifyRenewal({ paymentRef }).unwrap();
      } catch {
        // Even if verify fails transiently, fall through to polling status.
      }
      if (!cancelled) poll();
    };

    run();

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [paymentRef, verifyRenewal, getStatus, navigate]);

  if (state === "failed") {
    return (
      <StatusWrapper>
        <StatusCard>
          <StatusIcon $variant="error">!</StatusIcon>
          <StatusTitle>{t("billing.billingSuccess.failedTitle")}</StatusTitle>
          <StatusMessage>
            {t("billing.billingSuccess.failedMessage")}
          </StatusMessage>
          <PrimaryLink to={ROUTES.SUBSCRIBE}>
            {t("billing.billingSuccess.backToSubscribe")}
          </PrimaryLink>
        </StatusCard>
      </StatusWrapper>
    );
  }

  return (
    <StatusWrapper>
      <StatusCard>
        <Spinner />
        <StatusTitle>{t("billing.billingSuccess.confirmingTitle")}</StatusTitle>
        <StatusMessage>
          {t("billing.billingSuccess.confirmingMessage")}
        </StatusMessage>
      </StatusCard>
    </StatusWrapper>
  );
}
