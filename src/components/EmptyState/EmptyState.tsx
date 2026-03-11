import { Wrapper, Message } from "./EmptyState.styles";

interface EmptyStateProps {
  icon: string;
  message: string;
}

function EmptyState({ message }: EmptyStateProps) {
  return (
    <Wrapper>
      <Message>{message}</Message>
    </Wrapper>
  );
}

export default EmptyState;
