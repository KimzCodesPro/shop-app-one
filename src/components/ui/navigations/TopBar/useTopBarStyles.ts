import { useTheme } from "@/hooks";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ICON_SIZES } from "@/components/icons";
import { GLYPH_INSET } from "./TopBar.constants";
const { VS, HS } = scalingMethods;

const useTopBarStyles = () => {
  const colors = useTheme();
  const insets = useSafeAreaInsets();

  const styles = StyleSheet.create({
    safeAreaView: {
      paddingTop: insets.top,
    },
    container: {
      height: VS(50),
      alignSelf: "stretch",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    slot: {
      width: HS(ICON_SIZES.lg),
      justifyContent: "center",
    },
    backSlot: {
      alignItems: "flex-start",
      marginStart: -HS(GLYPH_INSET),
    },
    actionSlot: {
      alignItems: "flex-end",
      marginEnd: HS(GLYPH_INSET),
    },
  });

  return { colors, styles };
};

export default useTopBarStyles;
