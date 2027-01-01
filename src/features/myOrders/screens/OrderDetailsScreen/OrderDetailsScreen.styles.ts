import { spacing } from "@/constants";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
const { VS } = scalingMethods;

const styles = StyleSheet.create({
  content: {
    paddingBottom: VS(85),
  },
  gutter: { marginTop: spacing.space24.height },
  sectionTitle: {
    marginBottom: spacing.space12.height,
  },
});

export default styles;
