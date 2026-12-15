import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";
import { ITEM_HORIZONTAL_SPACE } from "./constant";
import { ItemHorizontalSpace } from "./types";

const useStyles = (itemHorizontalSpace?: ItemHorizontalSpace) => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      gap: ITEM_HORIZONTAL_SPACE[itemHorizontalSpace || "small"],
    },
  });

  return { styles, colors };
};

export default useStyles;
