import { Pressable } from "react-native";
import { PaginationDotProps } from "./PaginationDot.types";
import usePaginationDotStyles from "./usePaginationDotStyles";

const PaginationDot = ({ active, type, onPress }: PaginationDotProps) => {
  const { styles } = usePaginationDotStyles(type);

  return (
    <Pressable
      onPress={onPress}
      style={[styles.dot, active && styles.activeDot]}
    />
  );
};

export default PaginationDot;
