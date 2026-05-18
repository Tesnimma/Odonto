import { CalendarPlus, ScanLine, UserPlus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ROUTES, DASHBOARD_ROUTES } from "../../../../config/constants/routes";
import {
  ACTION_ACCENTS,
  Section,
  SectionTitle,
  Grid,
  ActionButton,
  IconCircle,
  ActionLabel,
} from "./QuickActions.styles";

function QuickActions() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const actions = [
    {
      key: "addPatient",
      label: t("dashboard.quickActions.addPatient"),
      icon: <UserPlus size={22} />,
      accent: ACTION_ACCENTS.addPatient,
      onClick: () =>
        navigate(
          `${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.PATIENTS}?new=true`,
        ),
    },
    {
      key: "scheduleAppointment",
      label: t("dashboard.quickActions.scheduleAppointment"),
      icon: <CalendarPlus size={22} />,
      accent: ACTION_ACCENTS.scheduleAppointment,
      onClick: () =>
        navigate(
          `${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.APPOINTMENTS}?new=true`,
        ),
    },
    {
      key: "uploadRadiograph",
      label: t("dashboard.quickActions.uploadRadiograph"),
      icon: <ScanLine size={22} />,
      accent: ACTION_ACCENTS.uploadRadiograph,
      onClick: () =>
        navigate(`${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.PATIENTS}`),
    },
  ];

  return (
    <Section>
      <SectionTitle>{t("dashboard.quickActions.title")}</SectionTitle>
      <Grid>
        {actions.map((action) => (
          <ActionButton
            key={action.key}
            type="button"
            onClick={action.onClick}
          >
            <IconCircle $accent={action.accent}>{action.icon}</IconCircle>
            <ActionLabel>{action.label}</ActionLabel>
          </ActionButton>
        ))}
      </Grid>
    </Section>
  );
}

export default QuickActions;
