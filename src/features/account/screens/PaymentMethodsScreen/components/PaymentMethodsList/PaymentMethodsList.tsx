import { PaymentCard } from "@/components/ui/card";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { CARD_TYPE_CONFIG } from "./PaymentMethodsList.constants";
import type { PaymentMethodsListProps } from "./PaymentMethodsList.types";

const PaymentMethodsList = ({
  items,
  selectedItem,
  defaultItem,
  onPress,
  style,
}: PaymentMethodsListProps) => {
  const { t } = useTranslation();

  const renderItems = items.map((item) => {
    const { label, color } = CARD_TYPE_CONFIG[item.cardType];

    const isSelected = item.id === selectedItem;
    const isDefault = item.id === defaultItem;

    return (
      <PaymentCard
        key={item.id}
        cardType={t(label)}
        cardNumber={item.cardNumber}
        expiryDate={item.expiryDate}
        variant={color}
        isDefault={isDefault}
        isSelected={isSelected}
        onPress={() => onPress(item.id)}
      />
    );
  });
  return <View style={style}>{renderItems}</View>;
};

export default PaymentMethodsList;
