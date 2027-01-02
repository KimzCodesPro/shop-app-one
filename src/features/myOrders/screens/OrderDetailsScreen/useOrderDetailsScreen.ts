import { useTranslation } from "@/hooks";
import { useRouter } from "expo-router";
import { useState } from "react";

const useOrderDetailsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const [viewCancelOrderModal, setViewCancelOrderModal] = useState(false);

  const openOrderTrackingHandler = () => {
    router.push({ pathname: "/myOrders/orderTracking" });
  };

  const cancelOrderHandler = () => {
    setViewCancelOrderModal(true);
  };

  return {
    viewCancelOrderModal,
    setViewCancelOrderModal,
    t,
    openOrderTrackingHandler,
    cancelOrderHandler,
  };
};

export default useOrderDetailsScreen;
