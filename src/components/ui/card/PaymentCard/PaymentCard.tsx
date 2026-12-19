import { IconBadge } from "../../display";
import { StatusPill } from "../../feedback";
import InfoCard from "../InfoCard/InfoCard";
import { PaymentCardProps } from "./PaymentCard.types";

const PaymentCard = ({
  cardNumber,
  cardType,
  expiryDate,
  variant = "info",
  isSelected,
  isDefault,
  onPress,
  style,
}: PaymentCardProps) => {
  const formattedCardNumber = `•••• •••• •••• ${cardNumber}`;

  return (
    <InfoCard onPress={onPress} style={style} isSelected={isSelected}>
      <InfoCard.Leading
        title={formattedCardNumber}
        description={`${cardType} · Expires ${expiryDate}`}
      />
      <InfoCard.Trailing>
        <IconBadge icon="credit-card" variant={variant} />
        {isDefault && (
          <StatusPill icon="check" label="Default" color={variant} />
        )}
      </InfoCard.Trailing>
    </InfoCard>
  );
};

export default PaymentCard;
