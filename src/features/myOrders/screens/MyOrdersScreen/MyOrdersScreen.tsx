import { ScreenLayout } from "@/components/ui/layout";
import { Tabs, TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { ActiveOrders, OrderHistory } from "./components";

const MyOrdersScreen = () => {
  const { t } = useTranslation();

  return (
    <ScreenLayout
      hasTabBar
      renderTopBar={() => <TopBar title={t("orders_title")} />}
    >
      <Tabs
        tabs={[
          {
            tabPrefix: "myOrder",
            tabTitle: t("orders_tabActive"),
            tabContent: <ActiveOrders />,
          },
          {
            tabPrefix: "history",
            tabTitle: t("orders_tabHistory"),
            tabContent: <OrderHistory />,
          },
        ]}
        initialTab="myOrder"
      />
    </ScreenLayout>
  );
};

export default MyOrdersScreen;
