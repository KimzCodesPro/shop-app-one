import { BottomSheetRef } from "@/components/ui/overlay";
import { useTranslation } from "@/hooks";
import addressesList from "@/mockData/addresses";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";

const useAddressListScreen = () => {
  const router = useRouter();

  const addressBottomSheetRef = useRef<BottomSheetRef | null>(null);

  const [defaultAddressId, setDefaultAddressId] = useState<string>("1");
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );

  const selectedAddressInfo = addressesList.find(
    (item) => item.id === selectedAddressId,
  );

  const AddressOpenFullInfoHandler = (id: string) => {
    setSelectedAddressId(id);
    addressBottomSheetRef.current?.present();
  };

  const setAddressAsDefaultHandler = () => {
    if (selectedAddressId) {
      setDefaultAddressId(selectedAddressId);
      addressBottomSheetRef.current?.dismiss();
    }
  };

  const deleteAddressHandler = () => {
    addressBottomSheetRef.current?.dismiss();
  };

  const editAddressHandler = () => {
    addressBottomSheetRef.current?.dismiss();
  };

  const addressBottomSheetDismissHandler = () => {
    setSelectedAddressId(null);
  };

  const { t, direction } = useTranslation();

  return {
    t,
    direction,
    router,
    selectedAddressId,
    defaultAddressId,
    addressBottomSheetRef,
    AddressOpenFullInfoHandler,
    addressBottomSheetDismissHandler,
    selectedAddressInfo,
    deleteAddressHandler,
    editAddressHandler,
    setAddressAsDefaultHandler,
  };
};

export default useAddressListScreen;
