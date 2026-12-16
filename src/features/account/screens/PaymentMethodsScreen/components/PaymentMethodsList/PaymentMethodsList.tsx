import { PaymentCard } from "@/components/ui/card";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { CARD_TYPE_CONFIG } from "./constants";
import type { PaymentMethodsListProps } from "./types";

const PaymentMethodsList = ({
  items,
  selectedItem,
  onPress,
  style,
}: PaymentMethodsListProps) => {
  console.log(selectedItem);
  const { t } = useTranslation();
  const renderItems = items.map((item) => {
    const { label, color } = CARD_TYPE_CONFIG[item.cardType];
    const isDefault = item.id === selectedItem;
    console.log(color);
    return (
      <PaymentCard
        key={item.id}
        cardType={t(label)}
        cardNumber={item.cardNumber}
        expiryDate={item.expiryDate}
        variant={color}
        isDefault={isDefault}
        isSelected={isDefault}
        onPress={() => onPress(item.id)}
      />
    );
  });
  return <View style={style}>{renderItems}</View>;
};

export default PaymentMethodsList;
