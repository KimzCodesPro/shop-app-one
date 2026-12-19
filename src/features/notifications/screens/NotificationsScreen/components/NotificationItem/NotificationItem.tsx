import Icon from "@/components/icons";
import { Typography } from "@/components/ui/typography";
import { View } from "react-native";
import { NOTIFICATION_ICON } from "./NotificationItem.constants";
import { NotificationItemProps } from "./NotificationItem.types";
import useNotificationItemStyles from "./useNotificationItemStyles";

const NotificationItem = ({
  type,
  title,
  description,
  timeAgo,
  style,
}: NotificationItemProps) => {
  const { styles, colors } = useNotificationItemStyles();

  return (
    <View style={[styles.container, style]}>
      <View style={styles.iconWrapper}>
        <Icon
          size="lg"
          name={NOTIFICATION_ICON[type]}
          color={colors.foreground.secondary}
        />
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Typography
            textTransform="capitalize"
            variant="normalBold"
            color={colors.foreground.primary}
          >
            {title}
          </Typography>
          <Typography
            textTransform="lowercase"
            variant="xsmallRegular"
            color={colors.foreground.tertiary}
          >
            {timeAgo}
          </Typography>
        </View>
        <View style={styles.description}>
          <Typography variant="smallRegular" color={colors.foreground.tertiary}>
            {description}
          </Typography>
        </View>
      </View>
    </View>
  );
};

export default NotificationItem;
