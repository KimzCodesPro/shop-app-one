import { radius, spacing } from "@/constants";
import { useTheme } from "@/hooks";
import { StatusVariant } from "@/types";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
import { VARIANT_TO_SCHEMA } from "./StatusPill.constants";
import { statusPillColor } from "./StatusPill.helpers";
import { StatusPillVariant } from "./StatusPill.types";
const { HS } = scalingMethods;

const useStatusPillStyles = (
  StatusVariant: Exclude<StatusVariant, "secondary">,
  variant: StatusPillVariant,
) => {
  const colors = useTheme();

  const { borderColor, backgroundColor, typographyColor } =
    statusPillColor(colors)[VARIANT_TO_SCHEMA[variant]][StatusVariant];

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor,
      borderWidth: HS(1),
      borderColor,
      paddingHorizontal: spacing.space8.width,
      paddingVertical: spacing.space4.height,
      borderRadius: radius.full,
      gap: spacing.space4.width,
    },
  });

  return { colors, styles, typographyColor };
};

export default useStatusPillStyles;
