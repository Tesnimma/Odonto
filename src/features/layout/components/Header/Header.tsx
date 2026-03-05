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
} from "./Header.styles";
import { t } from "i18next";

interface HeaderProps {
  firstName?: string;
  lastName?: string;
  role?: string;
  onAvatarClick?: () => void;
}

function Header({ firstName, lastName, role, onAvatarClick }: HeaderProps) {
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
        <AvatarButton onClick={onAvatarClick} aria-label="User menu">
          {initials}
        </AvatarButton>
      </HeaderRight>
    </HeaderWrapper>
  );
}

export default Header;
