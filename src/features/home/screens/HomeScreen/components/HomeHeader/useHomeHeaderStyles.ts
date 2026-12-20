import radius from "@/constants/radius";
import spacing from "@/constants/spacing";
import { useTheme } from "@/hooks";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
const { HS, VS } = scalingMethods;

const useHomeHeaderStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: spacing.space20.height,
    },
    rightSideContainer: {
      flexDirection: "row",
      gap: spacing.space12.width,
    },
    notificationIndicator: {
      width: HS(6),
      height: VS(6),
      borderRadius: radius.full,
      backgroundColor: colors.danger.base,
      position: "absolute",
      top: 0,
      end: 0,
    },
  });

  return { styles, colors };
};

export default useHomeHeaderStyles;
