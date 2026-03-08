import type { ReactNode } from "react";
import { Wrapper, TitleBlock, Title, Subtitle } from "./PageHeader.styles";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <Wrapper>
      <TitleBlock>
        <Title>{title}</Title>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </TitleBlock>
      {action && action}
    </Wrapper>
  );
}

export default PageHeader;