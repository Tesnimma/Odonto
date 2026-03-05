import { BadgeWrapper, type BadgeVariant } from "./Badge.styles";

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
}

function Badge({ label, variant = "light" }: BadgeProps) {
  return <BadgeWrapper $variant={variant}>{label}</BadgeWrapper>;
}

export default Badge;