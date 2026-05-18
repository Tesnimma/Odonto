import { useTranslation } from "react-i18next";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DiagnosisByType } from "../../../../types/dashboard.types";
import {
  AXIS_STROKE,
  colorForDiagnosisType,
  Card,
  DIAGNOSES_BAR_RADIUS,
  DIAGNOSES_CHART_MARGIN,
  DIAGNOSES_TOOLTIP_CONTENT_STYLE,
  DIAGNOSES_TOOLTIP_CURSOR,
  DIAGNOSES_X_AXIS_TICK,
  DIAGNOSES_Y_AXIS_TICK,
  GRID_STROKE,
  GRID_STROKE_DASHARRAY,
  Title,
  Subtitle,
  ChartArea,
  EmptyMessage,
} from "./DiagnosesChart.styles";

interface DiagnosesChartProps {
  data: DiagnosisByType[];
}

function DiagnosesChart({ data }: DiagnosesChartProps) {
  const { t } = useTranslation();
  const hasAny = data.some((d) => d.count > 0);
  const chartData = data.map((item) => ({
    ...item,
    label: t(`dashboard.diagnosisTypes.${item.type}`, {
      defaultValue: item.type,
    }),
  }));

  return (
    <Card>
      <div>
        <Title>{t("dashboard.charts.diagnosesTitle")}</Title>
        <Subtitle>{t("dashboard.charts.diagnosesSubtitle")}</Subtitle>
      </div>
      <ChartArea>
        {!hasAny ? (
          <EmptyMessage>{t("dashboard.charts.empty")}</EmptyMessage>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={DIAGNOSES_CHART_MARGIN}
            >
              <CartesianGrid
                strokeDasharray={GRID_STROKE_DASHARRAY}
                stroke={GRID_STROKE}
              />
              <XAxis
                dataKey="label"
                tick={DIAGNOSES_X_AXIS_TICK}
                stroke={AXIS_STROKE}
                interval={0}
              />
              <YAxis
                allowDecimals={false}
                tick={DIAGNOSES_Y_AXIS_TICK}
                stroke={AXIS_STROKE}
              />
              <Tooltip
                cursor={DIAGNOSES_TOOLTIP_CURSOR}
                contentStyle={DIAGNOSES_TOOLTIP_CONTENT_STYLE}
              />
              <Bar dataKey="count" radius={DIAGNOSES_BAR_RADIUS}>
                {chartData.map((entry) => (
                  <Cell
                    key={entry.type}
                    fill={colorForDiagnosisType(entry.type)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </ChartArea>
    </Card>
  );
}

export default DiagnosesChart;
