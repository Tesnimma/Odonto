import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  AlertTriangle,
  Bell,
  CalendarClock,
  Eye,
  Trash2,
  Volume2,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  type NotificationPreferences,
  useGetNotificationPreferencesQuery,
  useUpdateNotificationPreferencesMutation,
} from "../../redux/api/notificationPreferenceApi";
import {
  useDeleteNotificationMutation,
  useGetNotificationsQuery,
} from "../../redux/api/notificationApi";
import {
  ActionsRow,
  DangerButton,
  NotificationStack,
  SectionCard,
  SectionHint,
  SectionTitle,
  Toggle,
  ToggleDescription,
  ToggleLabel,
  ToggleLabelGroup,
  ToggleRow,
} from "./NotificationSettings.styles";

type PreferenceKey = keyof Omit<NotificationPreferences, "id" | "user_id">;

function NotificationSettings() {
  const { t } = useTranslation();
  const { data: preferences, isLoading: isLoadingPreferences } =
    useGetNotificationPreferencesQuery();
  const { data: notificationsData } = useGetNotificationsQuery();
  const [updateNotificationPreferences, { isLoading: isUpdating }] =
    useUpdateNotificationPreferencesMutation();
  const [deleteNotification, { isLoading: isDeleting }] =
    useDeleteNotificationMutation();
  const [localPreferences, setLocalPreferences] =
    useState<NotificationPreferences | null>(null);

  const notifications = useMemo(
    () => notificationsData?.data ?? [],
    [notificationsData]
  );

  useEffect(() => {
    if (preferences) {
      setLocalPreferences(preferences);
    }
  }, [preferences]);

  const handleToggle = async (key: PreferenceKey) => {
    if (!localPreferences || isUpdating) {
      return;
    }

    const nextValue = !localPreferences[key];
    setLocalPreferences({ ...localPreferences, [key]: nextValue });

    try {
      await updateNotificationPreferences({
        [key]: nextValue,
      }).unwrap();
    } catch {
      setLocalPreferences(localPreferences);
    }
  };

  const handleClearAll = async () => {
    if (
      notifications.length === 0 ||
      !window.confirm(t("settings.notifications.management.clear_confirm"))
    ) {
      return;
    }

    try {
      await Promise.all(
        notifications.map((notification) =>
          deleteNotification(notification.id).unwrap()
        )
      );
    } catch {
      return;
    }
  };

  const renderToggle = (
    key: PreferenceKey,
    icon: ReactNode,
    label: string,
    description: string
  ) => {
    const active = Boolean(localPreferences?.[key]);
    const disabled = isLoadingPreferences || isUpdating;

    return (
      <ToggleRow>
        <ToggleLabel>
          {icon}
          <ToggleLabelGroup>
            <span>{label}</span>
            <ToggleDescription>{description}</ToggleDescription>
          </ToggleLabelGroup>
        </ToggleLabel>
        <Toggle
          type="button"
          $active={active}
          aria-pressed={active}
          disabled={disabled}
          onClick={() => handleToggle(key)}
        />
      </ToggleRow>
    );
  };

  return (
    <NotificationStack>
      <SectionCard>
        <SectionTitle>
          {t("settings.notifications.preferences.title")}
        </SectionTitle>
        <SectionHint>{t("settings.notifications.preferences.hint")}</SectionHint>

        {renderToggle(
          "diagnosis_ready",
          <Bell size={16} />,
          t("settings.notifications.preferences.diagnosis_ready"),
          t("settings.notifications.preferences.diagnosis_ready_desc")
        )}
        {renderToggle(
          "low_confidence",
          <AlertTriangle size={16} />,
          t("settings.notifications.preferences.low_confidence"),
          t("settings.notifications.preferences.low_confidence_desc")
        )}
        {renderToggle(
          "appointment",
          <CalendarClock size={16} />,
          t("settings.notifications.preferences.appointment"),
          t("settings.notifications.preferences.appointment_desc")
        )}
      </SectionCard>

      <SectionCard>
        <SectionTitle>{t("settings.notifications.display.title")}</SectionTitle>

        {renderToggle(
          "show_badge_count",
          <Eye size={16} />,
          t("settings.notifications.display.badge_count"),
          t("settings.notifications.display.badge_count_desc")
        )}
        {renderToggle(
          "sound_alerts",
          <Volume2 size={16} />,
          t("settings.notifications.display.sound"),
          t("settings.notifications.display.sound_desc")
        )}
      </SectionCard>

      <SectionCard>
        <SectionTitle>{t("settings.notifications.management.title")}</SectionTitle>
        <SectionHint>{t("settings.notifications.management.hint")}</SectionHint>

        <ActionsRow>
          <DangerButton
            type="button"
            disabled={isDeleting || notifications.length === 0}
            onClick={handleClearAll}
          >
            <Trash2 size={16} />
            {t("settings.notifications.management.clear_all")}
          </DangerButton>
        </ActionsRow>
      </SectionCard>
    </NotificationStack>
  );
}

export default NotificationSettings;
