import spacing from "@/constants/spacing";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
const { VS } = scalingMethods;

const styles = StyleSheet.create({
  carouselContainer: {
    marginBottom: spacing.space24.height,
  },
  carouselImage: {
    width: "100%",
    height: "100%",
  },
  carouselIndicator: {
    position: "absolute",
    bottom: spacing.space16.height,
    left: 0,
    right: 0,
  },
  badgesRow: {
    position: "absolute",
    top: spacing.space12.height,
    start: spacing.space12.width,
    end: spacing.space12.width,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  row: {
    marginBottom: spacing.space16.height,
  },
  descriptionRow: {
    marginBottom: VS(140),
  },
});

export default styles;
