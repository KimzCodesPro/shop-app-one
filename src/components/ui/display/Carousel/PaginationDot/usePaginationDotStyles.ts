import { radius } from "@/constants";
import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";
import { DOT_DEFAULT_SIZE, DOT_SIZES } from "./PaginationDot.constants";
import { PaginationDotType } from "./PaginationDot.types";

const usePaginationDotStyles = (type: PaginationDotType) => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    dot: {
      height: DOT_DEFAULT_SIZE,
      width: DOT_DEFAULT_SIZE,
      borderRadius: radius.full,
      backgroundColor: colors.border.default,
    },
    activeDot: {
      backgroundColor: colors.primary.base,
      ...DOT_SIZES[type],
    },
  });
  return { styles, colors };
};

export default usePaginationDotStyles;
