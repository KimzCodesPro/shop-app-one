import spacing from "@/constants/spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  header: {
    gap: spacing.space16.height,
    marginBottom: spacing.space20.height,
  },
  cardStart: {
    marginBottom: spacing.space16.height,
    marginEnd: spacing.space8.width,
  },
  cardEnd: {
    marginBottom: spacing.space16.height,
    marginStart: spacing.space8.width,
  },
});

export default styles;
