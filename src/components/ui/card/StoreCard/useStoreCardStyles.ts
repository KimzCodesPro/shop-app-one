import { radius, spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
const { HS, VS } = scalingMethods;

const useStoreCardStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing.space12.width,
      backgroundColor: colors.background.surface,
      borderColor: colors.background.surface,
    },
    image: {
      width: spacing.space40.width,
      height: spacing.space40.width,
      borderRadius: radius.sm,
    },
    info: {
      flex: 1,
      gap: spacing.space4.height,
    },
    button: {
      alignSelf: "center",
      width: HS(82),
      height: VS(30),
    },
  });

  return { styles, colors };
};

export default useStoreCardStyles;
