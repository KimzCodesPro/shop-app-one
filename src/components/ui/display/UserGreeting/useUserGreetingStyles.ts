import { useTheme } from "@/hooks";
import { spacing } from "@/constants";
import { StyleSheet } from "react-native";
import { userGreetingTypography } from "./UserGreeting.helpers";

const useUserGreetingStyles = () => {
  const colors = useTheme();
  const TypographyMapping = userGreetingTypography(colors);

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      gap: spacing.space12.width,
      alignItems: "center",
    },
  });

  return { styles, colors, TypographyMapping };
};

export default useUserGreetingStyles;
