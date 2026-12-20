import { AddressCard } from "@/components/ui/card";
import { View } from "react-native";
import { AddressListProps } from "./AddressesList.types";

const AddressesList = ({
  items,
  selectedItem,
  defaultItem,
  onPress,
  style,
}: AddressListProps) => {
  const renderItems = items.map((item) => {
    const isDefault = defaultItem === item.id;
    const isSelected = selectedItem === item.id;

    return (
      <AddressCard
        key={item.id}
        city={item.governorate}
        address={`${item.buildingNum} ${item.streetName}, ${item.city}`}
        type={item.type}
        isSelected={isSelected}
        isDefault={isDefault}
        onPress={() => onPress(item.id)}
      />
    );
  });
  return <View style={style}>{renderItems}</View>;
};

export default AddressesList;
