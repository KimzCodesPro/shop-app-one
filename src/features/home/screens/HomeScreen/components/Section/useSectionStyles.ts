import spacing from "@/constants/spacing";
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";
import { ITEM_HORIZONTAL_SPACE } from "./Section.constants";
import { ItemHorizontalSpace } from "./Section.types";

const useSectionStyles = (itemHorizontalSpace?: ItemHorizontalSpace) => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      gap: ITEM_HORIZONTAL_SPACE[itemHorizontalSpace || "small"],
      paddingEnd: spacing.space4.width,
    },
  });

  return { styles, colors };
};

export default useSectionStyles;
