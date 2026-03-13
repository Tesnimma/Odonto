import { useEffect, useRef } from "react";
import { Settings, LogOut } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { capitalize } from "../../../../utils/strings";
import { ROUTES, DASHBOARD_ROUTES } from "../../../../config/constants/routes";
import {
  Wrapper,
  Dropdown,
  UserInfo,
  UserName,
  UserRole,
  MenuList,
  MenuItem,
  MenuButton,
  LogoutButton,
} from "./UserDropdown.styles";

interface UserDropdownProps {
  firstName?: string;
  lastName?: string;
  role?: string;
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

function UserDropdown({
  firstName,
  lastName,
  role,
  isOpen,
  onClose,
  onLogout,
}: UserDropdownProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);

  const displayName = `Dr. ${firstName ?? ""} ${lastName ?? ""}`.trim();
  const roleLabel = capitalize(role);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSettings = () => {
    navigate(`${ROUTES.DASHBOARD}/${DASHBOARD_ROUTES.SETTINGS}`);
    onClose();
  };

  const handleLogout = () => {
    onClose();
    onLogout();
  };

  return (
    <Wrapper ref={ref}>
      <Dropdown>
        {/* User info */}
        <UserInfo>
          <UserName>{displayName}</UserName>
          {roleLabel && <UserRole>{roleLabel}</UserRole>}
        </UserInfo>

        {/* Menu items */}
        <MenuList>
          <MenuItem>
            <MenuButton onClick={handleSettings}>
              <Settings size={16} />
              {t("header.settings")}
            </MenuButton>
          </MenuItem>
          <MenuItem>
            <LogoutButton onClick={handleLogout}>
              <LogOut size={16} />
              {t("header.logout")}
            </LogoutButton>
          </MenuItem>
        </MenuList>
      </Dropdown>
    </Wrapper>
  );
}

export default UserDropdown;