import { useTranslation } from "react-i18next";
import { ROUTES, DASHBOARD_ROUTES } from "../../config/constants/routes";
import { Wrapper, Code, Title, Message, BackLink } from "./ForbiddenPage.styles";

function ForbiddenPage() {
  const { t } = useTranslation();

  return (
    <Wrapper>
      <Code>403</Code>
      <Title>{t("forbidden.title")}</Title>
      <Message>{t("forbidden.message")}</Message>
      <BackLink to={`${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.HOME}`}>
        {t("forbidden.backToDashboard")}
      </BackLink>
    </Wrapper>
  );
}

export default ForbiddenPage;
