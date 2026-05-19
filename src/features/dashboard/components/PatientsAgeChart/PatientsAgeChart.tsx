import { useTranslation } from "react-i18next";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { PatientsByAge } from "../../../../types/dashboard.types";
import {
  AGE_CHART_INNER_RADIUS,
  AGE_CHART_OUTER_RADIUS,
  AGE_CHART_PADDING_ANGLE,
  AGE_TOOLTIP_CONTENT_STYLE,
  Card,
  Title,
  Subtitle,
  ChartArea,
  ChartCanvas,
  colorForAgeRange,
  EmptyMessage,
  LegendDot,
  LegendItem,
  LegendRow,
  PieLabelText,
} from "./PatientsAgeChart.styles";

interface PatientsAgeChartProps {
  data: PatientsByAge[];
}

const RANGE_ORDER: readonly string[] = [
  "Kids",
  "Teens",
  "Young Adults",
  "Adults",
  "Seniors",
];

const RANGE_KEYS: Record<string, string> = {
  Kids: "dashboard.ageRanges.kids",
  Teens: "dashboard.ageRanges.teens",
  "Young Adults": "dashboard.ageRanges.youngAdults",
  Adults: "dashboard.ageRanges.adults",
  Seniors: "dashboard.ageRanges.seniors",
};

interface SliceLabelProps {
  cx?: number;
  cy?: number;
  midAngle?: number;
  innerRadius?: number;
  outerRadius?: number;
  percent?: number;
}

function SliceLabel({
  cx = 0,
  cy = 0,
  midAngle = 0,
  innerRadius = 0,
  outerRadius = 0,
  percent = 0,
}: SliceLabelProps) {
  if (percent === 0) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  const pct = Math.round(percent * 100);
  return (
    <PieLabelText
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
    >
      {`${pct}%`}
    </PieLabelText>
  );
}

function rangeRank(range: string): number {
  const index = RANGE_ORDER.indexOf(range);
  return index === -1 ? RANGE_ORDER.length : index;
}

function PatientsAgeChart({ data }: PatientsAgeChartProps) {
  const { t } = useTranslation();

  const ordered = [...data].sort(
    (a, b) => rangeRank(a.range) - rangeRank(b.range),
  );

  const localized = ordered.map((item) => ({
    ...item,
    label: t(RANGE_KEYS[item.range] ?? "", { defaultValue: item.range }),
  }));

  const total = localized.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card>
      <div>
        <Title>{t("dashboard.charts.patientsAgeTitle")}</Title>
        <Subtitle>{t("dashboard.charts.patientsAgeSubtitle")}</Subtitle>
      </div>
      <ChartArea>
        {total === 0 ? (
          <EmptyMessage>{t("dashboard.charts.empty")}</EmptyMessage>
        ) : (
          <>
            <ChartCanvas>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={localized}
                    dataKey="count"
                    nameKey="label"
                    cx="50%"
                    cy="50%"
                    outerRadius={AGE_CHART_OUTER_RADIUS}
                    innerRadius={AGE_CHART_INNER_RADIUS}
                    paddingAngle={AGE_CHART_PADDING_ANGLE}
                    label={SliceLabel}
                    labelLine={false}
                  >
                    {localized.map((entry) => (
                      <Cell
                        key={entry.range}
                        fill={colorForAgeRange(entry.range)}
                      />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={AGE_TOOLTIP_CONTENT_STYLE} />
                </PieChart>
              </ResponsiveContainer>
            </ChartCanvas>
            <LegendRow>
              {localized.map((entry) => (
                <LegendItem key={entry.range}>
                  <LegendDot $color={colorForAgeRange(entry.range)} />
                  <span>{entry.label}</span>
                </LegendItem>
              ))}
            </LegendRow>
          </>
        )}
      </ChartArea>
    </Card>
  );
}

export default PatientsAgeChart;
