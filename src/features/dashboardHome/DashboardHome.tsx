import {
  Users,
  CalendarDays,
  ScanLine,
  Brain,
  UserPlus,
  Clock,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import {
  PageWrapper,
  StatsGrid,
  StatCard,
  StatCardHeader,
  StatLabel,
  StatIconWrapper,
  StatValue,
  StatTrend,
  SectionTitle,
  QuickActionsGrid,
  QuickActionCard,
  QuickActionIcon,
  QuickActionLabel,
  BottomRow,
  PanelCard,
  PanelHeader,
  PanelTitle,
  ViewAllLink,
  ActivityList,
  ActivityItem,
  ActivityText,
  ActivityTime,
  AppointmentList,
  AppointmentItem,
  AppointmentInfo,
  AppointmentName,
  AppointmentTime,
  AppointmentBadge,
} from "./DashboardHome.styles";
import colors from "../../config/constants/colors";

// ── Mock Data ─────────────────────────────────────────────────────────────────

const STATS = [
  {
    label: "Total Patients",
    value: "1,234",
    trend: "+12% from last month",
    positive: true,
    icon: <Users size={18} />,
  },
  {
    label: "Appointments Today",
    value: "18",
    trend: "+3% from last month",
    positive: true,
    icon: <CalendarDays size={18} />,
  },
  {
    label: "Pending Radiographs",
    value: "7",
    trend: "-5% from last month",
    positive: false,
    icon: <ScanLine size={18} />,
  },
  {
    label: "AI Diagnoses This Week",
    value: "45",
    trend: "+15% from last month",
    positive: true,
    icon: <Brain size={18} />,
  },
];

const QUICK_ACTIONS = [
  {
    label: "Add New Patient",
    icon: <UserPlus size={24} />,
    color: colors.primary,
  },
  {
    label: "Schedule Appointment",
    icon: <CalendarDays size={24} />,
    color: colors.secondary,
  },
  {
    label: "Upload Radiograph",
    icon: <ScanLine size={24} />,
    color: colors.light,
  },
];

const RECENT_ACTIVITY = [
  {
    text: "AI analysis completed for John Doe's radiograph",
    time: "2 minutes ago",
  },
  {
    text: "Dr. Smith validated diagnosis for Sarah Johnson",
    time: "15 minutes ago",
  },
  {
    text: "New patient Mike Williams added to the system",
    time: "1 hour ago",
  },
];

const TODAY_APPOINTMENTS = [
  { name: "Emma Davis",    time: "10:00 AM", type: "Checkup"  },
  { name: "James Wilson",  time: "11:30 AM", type: "Follow-up" },
  { name: "Lisa Thompson", time: "2:00 PM",  type: "X-Ray"    },
];

// ── Component ─────────────────────────────────────────────────────────────────

function DashboardHome() {
  return (
    <PageWrapper>
      {/* Stats */}
      <StatsGrid>
        {STATS.map((stat) => (
          <StatCard key={stat.label}>
            <StatCardHeader>
              <StatLabel>{stat.label}</StatLabel>
              <StatIconWrapper>{stat.icon}</StatIconWrapper>
            </StatCardHeader>
            <StatValue>{stat.value}</StatValue>
            <StatTrend $positive={stat.positive}>
              {stat.positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {stat.trend}
            </StatTrend>
          </StatCard>
        ))}
      </StatsGrid>

      {/* Quick Actions */}
      <div>
        <SectionTitle>Quick Actions</SectionTitle>
        <QuickActionsGrid>
          {QUICK_ACTIONS.map((action) => (
            <QuickActionCard key={action.label} onClick={() => {}}>
              <QuickActionIcon $color={action.color}>
                {action.icon}
              </QuickActionIcon>
              <QuickActionLabel>{action.label}</QuickActionLabel>
            </QuickActionCard>
          ))}
        </QuickActionsGrid>
      </div>

      {/* Bottom Row */}
      <BottomRow>
        {/* Recent Activity */}
        <PanelCard>
          <PanelHeader>
            <PanelTitle>Recent Activity</PanelTitle>
          </PanelHeader>
          <ActivityList>
            {RECENT_ACTIVITY.map((item) => (
              <ActivityItem key={item.text}>
                <ActivityText>{item.text}</ActivityText>
                <ActivityTime>
                  <Clock size={11} />
                  {item.time}
                </ActivityTime>
              </ActivityItem>
            ))}
          </ActivityList>
        </PanelCard>

        {/* Today's Appointments */}
        <PanelCard>
          <PanelHeader>
            <PanelTitle>Today's Appointments</PanelTitle>
            <ViewAllLink onClick={() => {}}>View All</ViewAllLink>
          </PanelHeader>
          <AppointmentList>
            {TODAY_APPOINTMENTS.map((appt) => (
              <AppointmentItem key={appt.name}>
                <AppointmentInfo>
                  <AppointmentName>{appt.name}</AppointmentName>
                  <AppointmentTime>{appt.time}</AppointmentTime>
                </AppointmentInfo>
                <AppointmentBadge>{appt.type}</AppointmentBadge>
              </AppointmentItem>
            ))}
          </AppointmentList>
        </PanelCard>
      </BottomRow>
    </PageWrapper>
  );
}

export default DashboardHome;