import { BottomSheetRef } from "@/components/ui/overlay";
import { useTranslation } from "@/hooks";
import paymentMethodsList from "@/mockData/paymentMethods";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";

const usePaymentMethodsScreen = () => {
  // hooks
  const { t, direction } = useTranslation();
  const router = useRouter();
  // refs
  const paymentBottomSheetRef = useRef<BottomSheetRef | null>(null);

  // states
  const [defaultPaymentMethodId, setDefaultPaymentMethodId] =
    useState<string>("1");
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<
    string | null
  >(null);

  const selectedPaymentMethodInfo = paymentMethodsList.find(
    (item) => item.id === selectedPaymentMethodId,
  );

  const paymentMethodOpenFullInfoHandler = (id: string) => {
    setSelectedPaymentMethodId(id);
    paymentBottomSheetRef.current?.present();
  };

  const setPaymentMethodAsDefaultHandler = (id: string) => {
    setDefaultPaymentMethodId(id);
    paymentBottomSheetRef.current?.dismiss();
  };

  const deletePaymentMethodHandler = (id: string) => {
    // Implement delete logic here
    console.log(`Deleting payment method with id: ${id}`);
    paymentBottomSheetRef.current?.dismiss();
  };

  const paymentBottomSheetDismissHandler = () => {
    setSelectedPaymentMethodId(null);
  };

  return {
    t,
    direction,
    router,
    paymentMethodsList,
    selectedPaymentMethodInfo,
    paymentBottomSheetRef,
    paymentMethodOpenFullInfoHandler,
    paymentBottomSheetDismissHandler,
    selectedPaymentMethodId,
    defaultPaymentMethodId,
    setPaymentMethodAsDefaultHandler,
    deletePaymentMethodHandler,
  };
};

export default usePaymentMethodsScreen;
