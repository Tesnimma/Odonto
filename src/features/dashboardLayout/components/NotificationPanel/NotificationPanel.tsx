import { useNavigate } from "react-router-dom";
import { CalendarClock, Bell, ClipboardList, type LucideIcon } from "lucide-react";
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

const NOTIFICATION_ICONS: Record<string, LucideIcon> = {
  diagnosis_ready: Bell,
  appointment_reminder: CalendarClock,
  appointment_note_ready: ClipboardList,
};

const resolveNotificationIcon = (type: string | undefined): LucideIcon => {
  if (!type) return Bell;
  if (NOTIFICATION_ICONS[type]) return NOTIFICATION_ICONS[type];
  if (type.includes("AppointmentNote")) return ClipboardList;
  if (type.includes("AppointmentReminder")) return CalendarClock;
  if (type.includes("Diagnosis")) return Bell;
  return Bell;
};

const normalizeNotificationType = (type: string | undefined): string => {
  if (!type) return "";
  if (type.includes("AppointmentNote")) return "appointment_note_ready";
  if (type.includes("AppointmentReminder")) return "appointment_reminder";
  if (type.includes("Diagnosis")) return "diagnosis_ready";
  return type;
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
    
    const type = notif.data.type ?? notif.type;

    
    const isAppointmentNote =
      type?.includes("AppointmentNote") || type === "appointment_note_ready";
    if (isAppointmentNote && notif.data.appointment_id) {
      return `${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.APPOINTMENTS}?summaryFor=${notif.data.appointment_id}`;
    }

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
              <NotificationIcon
                $type={normalizeNotificationType(notif.data.type ?? notif.type)}
              >
                {(() => {
                  const Icon = resolveNotificationIcon(
                    notif.data.type ?? notif.type,
                  );
                  return <Icon size={18} />;
                })()}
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
