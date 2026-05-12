import { useNavigate } from "react-router-dom";
import { CalendarClock, Bell } from "lucide-react";
import type { Notification } from "../../../../types/notification.types";
import { ROUTES, DASHBOARD_ROUTES } from "../../../../config/constants/routes";
import {
  Panel,
  PanelHeader,
  NotificationList,
  NotificationItem,
  NotificationIcon,
  NotificationContent,
  NotificationTitle,
  NotificationBody,
  NotificationTime,
  EmptyState,
} from "./NotificationPanel.styles";
import { useTranslation } from "react-i18next";

interface NotificationPanelProps {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClose: () => void;
}

const NOTIFICATION_ICONS: Record<string, React.ReactNode> = {
  diagnosis_ready: <Bell size={18} />,
  appointment_reminder: <CalendarClock size={18} />,
};

const formatTime = (dateStr: string) => {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

function NotificationPanel({
  notifications,
  unreadCount,
  isLoading,
  onMarkAsRead,
  onMarkAllAsRead,
  onClose,
}: NotificationPanelProps) {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const routeFor = (notif: Notification): string => {
    // All notifications open the same patient-detail modal; the kind determines which
    // tab is preselected. We match on either the short key or the Laravel FQCN since
    // both shapes can appear in the WS payload depending on backend overrides.
    // Note: we intentionally do NOT trust notif.data.action_url — the backend currently
    // sends paths like "/diagnoses/20" that don't exist in this SPA's route table.
    const type = notif.data.type ?? notif.type;
    const patientId = notif.data.patient_id;
    const base = `${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.PATIENTS}`;
    if (!patientId) return base;

    const isDiagnosis =
      type?.includes("Diagnosis") || type === "diagnosis_ready";
    const tab = isDiagnosis ? "diagnosis" : "overview";
    return `${base}?patientId=${patientId}&tab=${tab}`;
  };

  const handleClick = (notif: Notification) => {
    console.log("[notif click] data:", notif.data);
    if (!notif.read_at) onMarkAsRead(notif.id);
    onClose();
    navigate(routeFor(notif));
  };

  return (
    <Panel>
      <PanelHeader>
        <span>Notifications {unreadCount > 0 && `(${unreadCount})`}</span>
        {unreadCount > 0 && (
          <button onClick={onMarkAllAsRead}>
            {t("settings.notifications.markAllAsRead")}
          </button>
        )}
      </PanelHeader>

      <NotificationList>
        {isLoading ? (
          <EmptyState>Loading...</EmptyState>
        ) : notifications.length === 0 ? (
          <EmptyState>{t("notifications.empty")}</EmptyState>
        ) : (
          notifications.map((notif) => (
            <NotificationItem
              key={notif.id}
              $unread={!notif.read_at}
              onClick={() => handleClick(notif)}
            >
              <NotificationIcon $type={notif.data.type}>
                {NOTIFICATION_ICONS[notif.data.type] ?? <Bell size={18} />}
              </NotificationIcon>
              <NotificationContent>
                <NotificationTitle>
                  {t(notif.data.title, { defaultValue: notif.data.title })}
                </NotificationTitle>
                <NotificationBody>
                  {t(notif.data.body, {
                    ...notif.data.body_params,
                    defaultValue: notif.data.body,
                  })}
                </NotificationBody>
                <NotificationTime>
                  {formatTime(notif.created_at)}
                </NotificationTime>
              </NotificationContent>
            </NotificationItem>
          ))
        )}
      </NotificationList>
    </Panel>
  );
}

export default NotificationPanel;
