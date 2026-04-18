import {
  CardTitleContainer,
  IconContainer,
  StyledCardTitle
} from './Card.styles';
import { getGenderIcon } from './getGenderIcon';

export function CardTitle({ name, gender, className }) {
  const icon = getGenderIcon(gender);

  return (
    <CardTitleContainer className={className}>
      <StyledCardTitle className="card-title">{name}</StyledCardTitle>

      <IconContainer>{icon}</IconContainer>
    </CardTitleContainer>
  );
}
