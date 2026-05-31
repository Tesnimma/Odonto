import { useTranslation } from "react-i18next";
import {
  CardsGrid,
  PlanCard,
  PlanLabel,
  PlanPrice,
  PlanPeriod,
  SaveBadge,
  MonthsFree,
} from "./PlanSelector.styles";

export type PlanKey = "monthly" | "yearly";

interface Plan {
  key: PlanKey;
  label: string;
  amount: number; // in millimes (1 TND = 1000 millimes)
  months: number;
}

// Presentational only: static plan data, no backend call.
const PLANS: Plan[] = [
  { key: "monthly", label: "Monthly", amount: 29000, months: 1 },
  { key: "yearly", label: "Yearly", amount: 290000, months: 12 },
];

interface PlanSelectorProps {
  value: PlanKey | undefined;
  onChange: (plan: PlanKey) => void;
}

const formatAmount = (millimes: number) => `${millimes / 1000} TND`;

interface YearlySavings {
  pct: number;
  monthsFree: number;
}

// Derives yearly savings purely from the static prices.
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

  const monthly = PLANS.find((plan) => plan.key === "monthly");
  const yearly = PLANS.find((plan) => plan.key === "yearly");
  const savings = computeYearlySavings(monthly, yearly);

  return (
    <CardsGrid>
      {PLANS.map((plan) => {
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
