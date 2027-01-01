import { CardWrapper } from "@/components/ui/card";
import { StatusPill } from "@/components/ui/feedback";
import { Divider } from "@/components/ui/layout";
import { Typography } from "@/components/ui/typography";
import { ORDER_STATUS_CONFIG } from "@/features/myOrders/constants/order.constants";
import { useTranslation } from "@/hooks";
import { View } from "react-native";
import { OrderInfoProps } from "./OrderInfo.types";
import useOrderInfoStyles from "./useOrderInfoStyles";

const OrderInfo = ({ orderInfo }: OrderInfoProps) => {
  const { styles, colors } = useOrderInfoStyles();
  const { t } = useTranslation();

  return (
    <CardWrapper>
      <View style={styles.row}>
        <Typography variant="xsmallRegular" color={colors.foreground.tertiary}>
          {t("orders_detailsOrderNumber")}
        </Typography>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          {orderInfo.orderNumber}
        </Typography>
      </View>
      <Divider space="sm" />
      <View style={styles.row}>
        <Typography variant="xsmallRegular" color={colors.foreground.tertiary}>
          {t("orders_detailsPlaced")}
        </Typography>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          {orderInfo.placedAt}
        </Typography>
      </View>
      <Divider space="sm" />
      <View style={styles.row}>
        <Typography variant="xsmallRegular" color={colors.foreground.tertiary}>
          {t("orders_detailsStatus")}
        </Typography>
        <StatusPill
          color={ORDER_STATUS_CONFIG[orderInfo.status].color}
          label={t(ORDER_STATUS_CONFIG[orderInfo.status].label)}
        />
      </View>
    </CardWrapper>
  );
};

export default OrderInfo;
