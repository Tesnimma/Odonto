import { Bell } from "lucide-react";
import Badge from "../../../../components/Badge/Badge";
import { capitalize, getInitials } from "../../../../utils/strings";

import {
  HeaderWrapper,
  HeaderLeft,
  HeaderRight,
  WelcomeText,
  IconButton,
  NotificationDot,
  AvatarButton,
  AvatarWrapper,
} from "./Header.styles";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import UserDropdown from "../UserDropdown/UserDropdown";

interface HeaderProps {
  firstName?: string;
  lastName?: string;
  role?: string;
  onLogout: () => void;
}

function Header({ firstName, lastName, role, onLogout }: HeaderProps) {
  const { t } = useTranslation();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const initials = getInitials(firstName, lastName);
  const displayName = `Dr. ${firstName ?? ""} ${lastName ?? ""}`.trim();
  const roleLabel = capitalize(role);

  return (
    <HeaderWrapper>
      <HeaderLeft>
        <WelcomeText>
          {t("dashboard.welcome")}, {displayName}!
        </WelcomeText>
        {roleLabel && <Badge label={roleLabel} variant="light" />}
      </HeaderLeft>

      <HeaderRight>
        <IconButton aria-label="Notifications">
          <Bell size={18} />
          <NotificationDot />
        </IconButton>

       <AvatarWrapper>
          <AvatarButton
            onClick={() => setDropdownOpen((prev) => !prev)}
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
