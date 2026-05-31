import { useTranslation } from "react-i18next";
import { useGetPlansQuery } from "../../../../redux/api/billingApi";
import { getErrorMessage } from "../../../../utils/helpers/errorHandler";
import type { Plan, PlanKey } from "../../../../types/billing.types";
import {
  CardsGrid,
  PlanCard,
  PlanLabel,
  PlanPrice,
  PlanPeriod,
  SaveBadge,
  MonthsFree,
  StateText,
  ErrorText,
} from "./PlanSelector.styles";

interface PlanSelectorProps {
  value: PlanKey | undefined;
  onChange: (plan: PlanKey) => void;
}

const PLAN_ORDER: PlanKey[] = ["monthly", "yearly"];

const formatAmount = (millimes: number) => `${millimes / 1000} TND`;

interface YearlySavings {
  pct: number;
  monthsFree: number;
}

// Derives yearly savings purely from the fetched prices — never hardcoded.
function computeYearlySavings(
  monthly: Plan | undefined,
  yearly: Plan | undefined,
): YearlySavings | null {
  if (!monthly || !yearly || monthly.amount <= 0) return null;

  const yearlyEq = monthly.amount * 12;
  if (yearlyEq <= 0) return null;

  const pct = Math.round((1 - yearly.amount / yearlyEq) * 100);
  const monthsFree = Math.round((yearlyEq - yearly.amount) / monthly.amount);

  if (pct <= 0) return null;
  return { pct, monthsFree };
}

export default function PlanSelector({ value, onChange }: PlanSelectorProps) {
  const { t } = useTranslation();
  const { data: plans, isLoading, error } = useGetPlansQuery();

  if (isLoading) {
    return <StateText>{t("billing.planSelector.loading")}</StateText>;
  }

  if (error || !plans) {
    return <ErrorText>{t(getErrorMessage(error))}</ErrorText>;
  }

  const byKey = (key: PlanKey) => plans.find((plan) => plan.key === key);
  const monthly = byKey("monthly");
  const yearly = byKey("yearly");
  const savings = computeYearlySavings(monthly, yearly);

  const orderedPlans = PLAN_ORDER.map(byKey).filter(
    (plan): plan is Plan => Boolean(plan),
  );

  if (orderedPlans.length === 0) {
    return <StateText>{t("billing.planSelector.empty")}</StateText>;
  }

  return (
    <CardsGrid>
      {orderedPlans.map((plan) => {
        const isYearly = plan.key === "yearly";
        return (
          <PlanCard
            key={plan.key}
            type="button"
            $selected={value === plan.key}
            onClick={() => onChange(plan.key)}
            aria-pressed={value === plan.key}
          >
            {isYearly && savings && (
              <SaveBadge>
                {t("billing.planSelector.save", { pct: savings.pct })}
              </SaveBadge>
            )}
            <PlanLabel>{t(`billing.planSelector.${plan.key}`)}</PlanLabel>
            <PlanPrice>
              {formatAmount(plan.amount)}
              <PlanPeriod>
                {" "}
                {isYearly
                  ? t("billing.planSelector.perYear")
                  : t("billing.planSelector.perMonth")}
              </PlanPeriod>
            </PlanPrice>
            {isYearly && savings && savings.monthsFree > 0 && (
              <MonthsFree>
                {t("billing.planSelector.monthsFree", {
                  count: savings.monthsFree,
                })}
              </MonthsFree>
            )}
          </PlanCard>
        );
      })}
    </CardsGrid>
  );
}
