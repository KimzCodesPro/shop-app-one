import spacing from "@/constants/spacing";
import { useTheme } from "@/hooks";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
const { VS } = scalingMethods;

const useOrderDetailsStickyFooterStyles = () => {
  const colors = useTheme();
  const styles = StyleSheet.create({
    // last block of the scroll content, after the order summary; ScreenLayout
    // already supplies the side and bottom padding
    container: {
      height: VS(85),
      alignItems: "center",
      justifyContent: "center",
      borderTopWidth: 1,
      borderTopColor: colors.border.default,
      backgroundColor: colors.background.base,
      paddingTop: spacing.space12.height,
      paddingHorizontal: spacing.space24.width,
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
    },
  });

  return { styles, colors };
};

export default useOrderDetailsStickyFooterStyles;
