import {
  CalendarDays,
  ClipboardCheck,
  SearchCheck,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import PageHeader from "../../components/PageHeader/PageHeader";
import { useGetDashboardQuery } from "../../redux/api/dashboardApi";
import { getErrorMessage } from "../../utils/helpers/errorHandler";
import StatCard from "./components/StatCard/StatCard";
import DiagnosesChart from "./components/DiagnosesChart/DiagnosesChart";
import PatientsAgeChart from "./components/PatientsAgeChart/PatientsAgeChart";
import WeeklyAppointmentsChart from "./components/WeeklyAppointmentsChart/WeeklyAppointmentsChart";
import TodaySchedule from "./components/TodaySchedule/TodaySchedule";
import PendingDiagnosesList from "./components/PendingDiagnosesList/PendingDiagnosesList";
import QuickActions from "./components/QuickActions/QuickActions";
import {
  PageWrapper,
  StatsGrid,
  TwoColumnRow,
  ErrorBanner,
  SkeletonCard,
  SkeletonPanel,
} from "./DashboardFeature.styles";

function DashboardSkeleton() {
  return (
    <PageWrapper>
      <StatsGrid>
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={`stat-skel-${i}`} />
        ))}
      </StatsGrid>
      <TwoColumnRow>
        <SkeletonPanel />
        <SkeletonPanel />
      </TwoColumnRow>
      <TwoColumnRow>
        <SkeletonPanel />
        <SkeletonPanel />
      </TwoColumnRow>
    </PageWrapper>
  );
}

function DashboardFeature() {
  const { t } = useTranslation();
  const { data, isLoading, error } = useGetDashboardQuery();

  return (
    <PageWrapper>
      <PageHeader
        title={t("dashboard.title")}
        subtitle={t("dashboard.subtitle")}
      />

      {(() => {
        if (isLoading) return <DashboardSkeleton />;

        if (error) {
          return <ErrorBanner>{t(getErrorMessage(error))}</ErrorBanner>;
        }

        if (!data) return null;

        return (
          <>
            <StatsGrid>
              <StatCard
                label={t("dashboard.stats.totalPatients")}
                value={data.total_patients}
                icon={<Users size={22} />}
                growthPercentage={data.patients_growth_percentage}
              />
              <StatCard
                label={t("dashboard.stats.appointmentsThisMonth")}
                value={data.appointments_this_month}
                icon={<CalendarDays size={22} />}
                growthPercentage={data.appointments_growth_percentage}
              />
              <StatCard
                label={t("dashboard.stats.avgDiagnosisAccuracy")}
                value={`${data.avg_diagnosis_accuracy}%`}
                icon={<SearchCheck size={22} />}
              />
              <StatCard
                label={t("dashboard.stats.pendingValidations")}
                value={data.pending_validations}
                icon={<ClipboardCheck size={22} />}
              />
            </StatsGrid>

            <QuickActions />

            <TwoColumnRow>
              <DiagnosesChart data={data.diagnoses_by_type} />
              <PatientsAgeChart data={data.patients_by_age} />
            </TwoColumnRow>

            <WeeklyAppointmentsChart data={data.appointments_this_week} />

            <TwoColumnRow>
              <TodaySchedule appointments={data.today_appointments} />
              <PendingDiagnosesList items={data.latest_pending_diagnoses} />
            </TwoColumnRow>
          </>
        );
      })()}
    </PageWrapper>
  );
}

export default DashboardFeature;
