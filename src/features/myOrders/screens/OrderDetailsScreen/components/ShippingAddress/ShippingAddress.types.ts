import { AddressTypes } from "@/components/ui/card/AddressCard/AddressCard.types";

export type ShippingAddressProps = {
  type: AddressTypes;
  userName: string;
  address: string;
  phoneNumber: string;
};
