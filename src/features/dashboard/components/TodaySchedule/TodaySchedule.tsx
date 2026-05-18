import { Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import EmptyState from "../../../../components/EmptyState/EmptyState";
import { ROUTES, DASHBOARD_ROUTES } from "../../../../config/constants/routes";
import type { TodayAppointment } from "../../../../types/dashboard.types";
import {
  Card,
  Header,
  Title,
  ViewAll,
  List,
  Item,
  PatientBlock,
  PatientName,
  Time,
  StatusBadge,
} from "./TodaySchedule.styles";

interface TodayScheduleProps {
  appointments: TodayAppointment[];
}

type Tone = "blue" | "green" | "yellow" | "red";

function statusTone(status: string): Tone {
  const value = status.toLowerCase();
  if (value === "confirmed") return "green";
  if (value === "completed") return "blue";
  if (value === "pending") return "yellow";
  if (value === "cancelled") return "red";
  return "blue";
}

function TodaySchedule({ appointments }: TodayScheduleProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const visible = appointments.slice(0, 5);

  return (
    <Card>
      <Header>
        <Title>{t("dashboard.todaySchedule.title")}</Title>
        <ViewAll
          type="button"
          onClick={() =>
            navigate(`${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.APPOINTMENTS}`)
          }
        >
          {t("dashboard.todaySchedule.viewAll")}
        </ViewAll>
      </Header>

      {visible.length === 0 ? (
        <EmptyState
          icon=""
          message={t("dashboard.todaySchedule.empty")}
        />
      ) : (
        <List>
          {visible.map((appt) => {
            const statusKey = `appointments.status.${appt.status.toLowerCase()}`;
            const label = t(statusKey, { defaultValue: appt.status });
            return (
              <Item key={appt.id}>
                <PatientBlock>
                  <PatientName>{appt.patient_name}</PatientName>
                  <Time>
                    <Clock size={12} />
                    {appt.time}
                  </Time>
                </PatientBlock>
                <StatusBadge $tone={statusTone(appt.status)}>{label}</StatusBadge>
              </Item>
            );
          })}
        </List>
      )}
    </Card>
  );
}

export default TodaySchedule;
