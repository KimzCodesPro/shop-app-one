import spacing from "@/constants/spacing";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  listHeader: {
    marginBottom: spacing.space12.height,
  },
  cardStart: {
    marginEnd: spacing.space8.width,
    marginBottom: spacing.space16.height,
  },
  cardEnd: {
    marginStart: spacing.space8.width,
    marginBottom: spacing.space16.height,
  },
});

export default styles;
