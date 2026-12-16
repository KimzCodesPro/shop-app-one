import spacing from "@/constants/spacing";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
const { HS } = scalingMethods;

const styles = StyleSheet.create({
  brand: {
    marginBottom: spacing.space16.height,
    width: HS(90),
  },
});

export default styles;
