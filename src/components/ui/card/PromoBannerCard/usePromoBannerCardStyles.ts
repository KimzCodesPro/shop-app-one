import radius from "@/constants/radius";
import spacing from "@/constants/spacing";
import { useTheme } from "@/hooks";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
const { HS, VS } = scalingMethods;
const usePromoBannerCardStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      height: VS(120),
      flexDirection: "row",
      justifyContent: "space-between",
      borderRadius: radius.lg,
      overflow: "hidden",
      backgroundColor: colors.background.surfaceRaised,
    },
    info: {
      alignSelf: "center",
      paddingHorizontal: spacing.space24.width,
    },
    img: {
      width: HS(100),
      height: "100%",
      borderRadius: radius.lg,
    },
  });

  return { styles, colors };
};

export default usePromoBannerCardStyles;
