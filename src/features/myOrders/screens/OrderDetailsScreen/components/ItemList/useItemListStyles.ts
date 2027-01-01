import spacing from "@/constants/spacing";
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useItemListStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      gap: spacing.space12.height,
    },
  });

  return { styles, colors };
};

export default useItemListStyles;
