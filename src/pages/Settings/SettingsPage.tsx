import { useState } from "react";
import { Bell, Building2, UserRound, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import AssistantsSettings from "../../features/AssistantsSettings/AssistantsSettings";
import NotificationSettings from "../../features/NotificationSettings/NotificationSettings";
import ClinicSettings from "../../components/ClinicSettings/ClinicSettings";
import ProfileSettings from "../../components/ProfileSettings/ProfileSettings";
import useAvailabilityDraft from "../../hooks/useAvailabilityDraft";
import { useRole } from "../../hooks/useRole";
import PageHeader from "../../components/PageHeader/PageHeader";
import {
  ContentCard,
  PageWrapper,
  TabButton,
  Tabs,
} from "./SettingsPage.styles";

type SettingsTab = "profile" | "clinic" | "notifications" | "assistants";

function SettingsPage() {
  const { t } = useTranslation();
  const { isDentist } = useRole();
  const availabilityDraft = useAvailabilityDraft();
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");

  const tabItems = [
    {
      key: "profile" as const,
      label: t("settings.tabs.profile"),
      icon: <UserRound size={18} />,
    },
    {
      key: "clinic" as const,
      label: t("settings.tabs.clinic"),
      icon: <Building2 size={18} />,
      dentistOnly: true,
    },
    {
      key: "notifications" as const,
      label: t("settings.tabs.notifications"),
      icon: <Bell size={18} />,
      dentistOnly: true,
    },
    {
      key: "assistants" as const,
      label: t("settings.tabs.assistants"),
      icon: <Users size={18} />,
      dentistOnly: true,
    },
  ].filter((tab) => isDentist || !tab.dentistOnly);

  return (
    <PageWrapper>
      <PageHeader
        title={t("settings.title")}
        subtitle={t("settings.subtitle")}
      />

      <Tabs>
        {tabItems.map((tab) => (
          <TabButton
            key={tab.key}
            type="button"
            $active={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.icon}
            {tab.label}
          </TabButton>
        ))}
      </Tabs>

      <ContentCard $plain={activeTab === "profile"}>
        {activeTab === "profile" && <ProfileSettings />}
        {activeTab === "clinic" && <ClinicSettings {...availabilityDraft} />}
        {activeTab === "notifications" && <NotificationSettings />}
        {activeTab === "assistants" && <AssistantsSettings />}
      </ContentCard>
    </PageWrapper>
  );
}

export default SettingsPage;
