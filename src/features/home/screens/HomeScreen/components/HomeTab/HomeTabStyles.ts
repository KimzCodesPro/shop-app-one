import { spacing } from "@/constants";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
const { HS } = scalingMethods;

const styles = StyleSheet.create({
  sectionsContainer: {
    marginTop: spacing.space24.height,
    gap: spacing.space24.height,
  },
  product: {
    width: HS(140),
  },
});

export default styles;
