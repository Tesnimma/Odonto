import type { ReactNode } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Card, Header, Label, IconWrapper, Value, Growth } from "./StatCard.styles";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: ReactNode;
  growthPercentage?: number;
}

function formatGrowth(value: number): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${value}%`;
}

function StatCard({ label, value, icon, growthPercentage }: StatCardProps) {
  const hasGrowth = growthPercentage !== undefined;
  const positive = hasGrowth && (growthPercentage as number) >= 0;

  return (
    <Card>
      <Header>
        <Label>{label}</Label>
        <IconWrapper>{icon}</IconWrapper>
      </Header>
      <Value>{value}</Value>
      {hasGrowth && (
        <Growth $positive={positive}>
          {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {formatGrowth(growthPercentage as number)}
        </Growth>
      )}
    </Card>
  );
}

export default StatCard;
