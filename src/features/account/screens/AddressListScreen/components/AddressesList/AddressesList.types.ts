import { AddressTypes } from "@/components/ui/card/AddressCard/AddressCard.types";
import type { StyleProp, ViewStyle } from "react-native";

export type AddressItemInfo = {
  id: string;
  governorate: string;
  streetName: string;
  buildingNum: string;
  city: string;
  floorNum: string;
  landMark: string;
  type: AddressTypes;
};

export type AddressListProps = {
  items: AddressItemInfo[];
  selectedItem: string | null;
  defaultItem: string;
  onPress: (id: string) => void;
  style?: StyleProp<ViewStyle>;
};
