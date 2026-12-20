import { UserGreetingProps } from "@/components/ui/display/UserGreeting/UserGreeting.types";
import { StyleProp, ViewStyle } from "react-native";

export type HomeHeaderProps = Pick<
  UserGreetingProps,
  "userName" | "meta" | "imgSrc"
> & {
  unReadNotifications: boolean;
  onUserPress: () => void;
  onFavoritePress: () => void;
  onNotificationPress: () => void;
  style?: StyleProp<ViewStyle>;
};
