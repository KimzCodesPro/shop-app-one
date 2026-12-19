import radius from "@/constants/radius";
import spacing from "@/constants/spacing";
import { useTheme } from "@/hooks";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
const { HS, VS } = scalingMethods;

const useNotificationItemStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      paddingVertical: spacing.space16.height,
      gap: spacing.space12.width,
    },
    iconWrapper: {
      width: HS(48),
      height: VS(48),
      backgroundColor: colors.background.surface,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
    content: {
      flex: 1,
      gap: spacing.space8.height,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    description: {},
  });

  return { styles, colors };
};

export default useNotificationItemStyles;
