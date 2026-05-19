import { useTranslation } from "react-i18next";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AppointmentThisWeek } from "../../../../types/dashboard.types";
import {
  AXIS_STROKE,
  AXIS_TICK,
  Card,
  GRID_STROKE,
  GRID_STROKE_DASHARRAY,
  Title,
  Subtitle,
  ChartArea,
  EmptyMessage,
  WEEKLY_CHART_MARGIN,
  WEEKLY_LINE_ACTIVE_DOT,
  WEEKLY_LINE_DOT,
  WEEKLY_LINE_STROKE,
  WEEKLY_LINE_STROKE_WIDTH,
  WEEKLY_TOOLTIP_CONTENT_STYLE,
} from "./WeeklyAppointmentsChart.styles";

interface WeeklyAppointmentsChartProps {
  data: AppointmentThisWeek[];
}

function WeeklyAppointmentsChart({ data }: WeeklyAppointmentsChartProps) {
  const { t } = useTranslation();

  return (
    <Card>
      <div>
        <Title>{t("dashboard.charts.weeklyAppointmentsTitle")}</Title>
        <Subtitle>{t("dashboard.charts.weeklyAppointmentsSubtitle")}</Subtitle>
      </div>
      <ChartArea>
        {data.length === 0 ? (
          <EmptyMessage>{t("dashboard.charts.empty")}</EmptyMessage>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={WEEKLY_CHART_MARGIN}
            >
              <CartesianGrid
                strokeDasharray={GRID_STROKE_DASHARRAY}
                stroke={GRID_STROKE}
              />
              <XAxis
                dataKey="day"
                tick={AXIS_TICK}
                stroke={AXIS_STROKE}
              />
              <YAxis
                allowDecimals={false}
                tick={AXIS_TICK}
                stroke={AXIS_STROKE}
                domain={[0, (max: number) => Math.max(max, 5)]}
              />
              <Tooltip contentStyle={WEEKLY_TOOLTIP_CONTENT_STYLE} />
              <Line
                type="monotone"
                dataKey="count"
                stroke={WEEKLY_LINE_STROKE}
                strokeWidth={WEEKLY_LINE_STROKE_WIDTH}
                dot={WEEKLY_LINE_DOT}
                activeDot={WEEKLY_LINE_ACTIVE_DOT}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </ChartArea>
    </Card>
  );
}

export default WeeklyAppointmentsChart;
