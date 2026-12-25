import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";

const OrderDetailsScreen = () => {
  const { t } = useTranslation();

  return (
    <ScreenLayout
      renderTopBar={() => <TopBar title={t("orders_detailsTitle")} goBack />}
    >
      {null}
    </ScreenLayout>
  );
};

export default OrderDetailsScreen;
