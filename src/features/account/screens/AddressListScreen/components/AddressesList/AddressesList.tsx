import { AddressCard } from "@/components/ui/card";
import { View } from "react-native";
import { AddressListProps } from "./types";

const AddressesList = ({
  items,
  selectedItem,
  onPress,
  style,
}: AddressListProps) => {
  const renderItems = items.map((item) => {
    return (
      <AddressCard
        key={item.id}
        city={item.governorate}
        address={`${item.buildingNum} ${item.streetName}, ${item.city}`}
        type={item.type}
        isSelected={selectedItem === item.id}
        onPress={() => onPress(item.id)}
      />
    );
  });
  return <View style={style}>{renderItems}</View>;
};

export default AddressesList;
