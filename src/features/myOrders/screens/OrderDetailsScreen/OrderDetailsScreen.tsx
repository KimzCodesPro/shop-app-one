import {
  Gutter,
  ScreenLayout,
  SectionTitle,
  VerticalScrollView,
} from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { ORDER_INFO, ORDER_ITEMS, ORDER_SUMMARY } from "@/mockData/orders";
import { useRouter } from "expo-router";
import {
  ItemList,
  OrderDetailsStickyFooter,
  OrderInfo,
  OrderSummary,
  Payment,
  ShippingAddress,
} from "./components";
import styles from "./OrderDetailsScreen.styles";

const OrderDetailsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <ScreenLayout
      contentContainerStyle={styles.content}
      paddingSides="none"
      renderTopBar={() => (
        <Gutter>
          <TopBar title={t("orders_detailsTitle")} goBack />
        </Gutter>
      )}
    >
      <VerticalScrollView>
        {/* Order Information Section */}
        <Gutter>
          <SectionTitle
            title={t("orders_detailsOrderInfo")}
            size="sm"
            style={styles.sectionTitle}
          />
          <OrderInfo orderInfo={ORDER_INFO} />
        </Gutter>

        {/* Order Items Section */}
        <Gutter style={styles.gutter}>
          <SectionTitle
            title={t("orders_detailsItems", { count: 3 })}
            size="sm"
            style={styles.sectionTitle}
          />
          <ItemList items={ORDER_ITEMS} />
        </Gutter>

        {/* shipping address section */}
        <Gutter style={styles.gutter}>
          <SectionTitle
            title={t("common_shippingAddress")}
            size="sm"
            style={styles.sectionTitle}
          />
          <ShippingAddress
            type="home"
            userName="John Doe"
            address="Building 14, Smouha, Alexandria, EG"
            phoneNumber="0100 234 6578"
          />
        </Gutter>
        {/* payment section */}
        <Gutter style={styles.gutter}>
          <SectionTitle
            title={t("orders_detailsPayment")}
            size="sm"
            style={styles.sectionTitle}
          />
          <Payment type="Visa" cardNumber="1234" />
        </Gutter>

        {/* Order Summary Section */}
        <Gutter style={styles.gutter}>
          <SectionTitle
            title={t("common_orderSummary")}
            size="sm"
            style={styles.sectionTitle}
          />
          <OrderSummary summary={ORDER_SUMMARY} />
        </Gutter>
      </VerticalScrollView>

      <OrderDetailsStickyFooter
        onPress={() => router.push({ pathname: "/myOrders/orderTracking" })}
      />
    </ScreenLayout>
  );
};

export default OrderDetailsScreen;
