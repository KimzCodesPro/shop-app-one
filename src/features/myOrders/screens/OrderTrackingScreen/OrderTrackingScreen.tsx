import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";

const OrderTrackingScreen = () => {
  const { t } = useTranslation();

  return (
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("orders_trackingTitle")} goBack />}
    >
      {null}
    </ScreenLayout>
  );
};

export default OrderTrackingScreen;
