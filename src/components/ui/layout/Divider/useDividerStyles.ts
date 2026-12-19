import { useTheme } from "@/hooks";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
import { DIVIDER_SPACE } from "./constants";
import { DividerSpace } from "./types";
const { VS } = scalingMethods;

const useStyles = (space: DividerSpace) => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {
      marginVertical: DIVIDER_SPACE[space],
      height: VS(1),
      backgroundColor: colors.border.default,
    },
  });

  return { styles, colors };
};

export default useStyles;
