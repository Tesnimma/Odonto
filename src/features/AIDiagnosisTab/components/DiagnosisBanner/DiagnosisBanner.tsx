import { useTranslation } from "react-i18next";
import type { DiagnosisStatus } from "../../../../types/diagnosis.types";
import FormattedDate from "../../../../components/FormattedDate/FormattedDate";
import {
  BannerContainer,
  Spinner,
  BannerText,
  DateBadge,
} from "./DiagnosisBanner.styles";

interface DiagnosisBannerProps {
  status: DiagnosisStatus;
  date?: string;
  findingCount?: number;
}

function DiagnosisBanner({
  status,
  date,
  findingCount = 0,
}: DiagnosisBannerProps) {
  const { t } = useTranslation();

  if (status === "processing") {
    return (
      <BannerContainer $status="processing">
        <Spinner />
        <BannerText>{t("diagnosis.processingMessage")}</BannerText>
      </BannerContainer>
    );
  }

  return (
    <BannerContainer $status="done">
      <BannerText>
        {t("diagnosis.completedMessage")}
        {date && (
          <DateBadge>
            {" "}
            · <FormattedDate date={date} format="short" />
          </DateBadge>
        )}
        {findingCount > 0 && (
          <DateBadge>
            {" "}
            · {t("diagnosis.findingsDetected", { count: findingCount })}
          </DateBadge>
        )}
      </BannerText>
    </BannerContainer>
  );
}

export default DiagnosisBanner;
