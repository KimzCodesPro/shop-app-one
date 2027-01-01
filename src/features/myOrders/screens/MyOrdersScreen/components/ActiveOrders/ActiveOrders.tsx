import { EmptyState } from "@/components/ui/feedback";
import { useTranslation } from "@/hooks";
import { HAS_MY_ORDERS, MY_ORDERS_LIST } from "@/mockData/orders";
import { useRouter } from "expo-router";
import OrderList from "../OrderList/OrderList";

const ActiveOrders = () => {
  const { t } = useTranslation();
  const router = useRouter();

  if (!HAS_MY_ORDERS) {
    return (
      <EmptyState
        type="ordersActive"
        variant="info"
        title={t("orders_emptyActiveTitle")}
        description={t("orders_emptyActiveDesc")}
        actionBtn={{
          title: t("common_startShopping"),
          onPress: () => {
            router.replace("/");
          },
        }}
      />
    );
  }
  return <OrderList orders={MY_ORDERS_LIST} />;
};

export default ActiveOrders;
