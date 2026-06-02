import { Bell, Menu } from "lucide-react";
import Badge from "../../../../components/Badge/Badge";
import {
  capitalize,
  getDisplayName,
  getInitials,
} from "../../../../utils/strings";
import {
  HeaderWrapper,
  HeaderLeft,
  HeaderRight,
  WelcomeText,
  WelcomePrefix,
  IconButton,
  AvatarButton,
  AvatarWrapper,
  NotificationBadge,
  NotificationWrapper,
} from "./Header.styles";
import { useTranslation } from "react-i18next";
import { useState, useRef, useEffect } from "react";
import UserDropdown from "../UserDropdown/UserDropdown";
import { MenuButton } from "../../DashboardLayout.styles";
import { useNotifications } from "../../../../hooks/useNotifications";
import NotificationPanel from "../NotificationPanel/NotificationPanel";

interface HeaderProps {
  firstName?: string;
  lastName?: string;
  role?: string;
  onLogout: () => void;
  onMenuClick: () => void;
}

function Header({
  firstName,
  lastName,
  role,
  onLogout,
  onMenuClick,
}: HeaderProps) {
  const { t } = useTranslation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  const { notifications, unreadCount, isLoading, markAsRead, markAllAsRead } =
    useNotifications();

  const initials = getInitials(firstName, lastName);
  const displayName = getDisplayName(firstName, lastName, role);
  const roleLabel = capitalize(role);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNotifMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifOpen((prev) => !prev);
    setDropdownOpen(false);
  };

  const handleAvatarMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDropdownOpen((prev) => !prev);
    setNotifOpen(false);
  };

  return (
    <HeaderWrapper>
      <HeaderLeft>
        <MenuButton onClick={onMenuClick} aria-label="Open menu">
          <Menu size={22} />
        </MenuButton>
        <WelcomeText>
          <WelcomePrefix>{t("dashboard.welcome")}, </WelcomePrefix>
          {displayName}!
        </WelcomeText>
        {roleLabel && <Badge label={roleLabel} variant="light" />}
      </HeaderLeft>

      <HeaderRight>
        <NotificationWrapper ref={notifRef}>
          <IconButton
            aria-label="Notifications"
            onMouseDown={handleNotifMouseDown}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <NotificationBadge>
                {unreadCount > 99 ? "99+" : unreadCount}
              </NotificationBadge>
            )}
          </IconButton>

          {notifOpen && (
            <NotificationPanel
              notifications={notifications}
              unreadCount={unreadCount}
              isLoading={isLoading}
              onMarkAsRead={(id) => markAsRead(id)}
              onMarkAllAsRead={() => markAllAsRead()}
              onClose={() => setNotifOpen(false)}
            />
          )}
        </NotificationWrapper>

        <AvatarWrapper ref={avatarRef}>
          <AvatarButton
            onMouseDown={handleAvatarMouseDown}
            aria-label="User menu"
          >
            {initials}
          </AvatarButton>
          <UserDropdown
            firstName={firstName}
            lastName={lastName}
            role={role}
            isOpen={dropdownOpen}
            onClose={() => setDropdownOpen(false)}
            onLogout={onLogout}
          />
        </AvatarWrapper>
      </HeaderRight>
    </HeaderWrapper>
  );
}

export default Header;
