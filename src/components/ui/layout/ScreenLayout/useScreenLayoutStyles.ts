import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CONTENT_BOTTOM_GAP,
  SIDE_PADDING,
  TOP_BAR_GAP,
} from "./ScreenLayout.constants";
import { UseStylesArgs } from "./ScreenLayout.types";

const useScreenLayoutStyles = ({
  hasTopBar,
  hasTabBar,
  hasTopBarGap,
  paddingSides,
  horizontalCenterAlignment,
  verticalCenterAlignment,
}: UseStylesArgs) => {
  const colors = useTheme();
  const insets = useSafeAreaInsets();

  const paddingTop = hasTopBar ? 0 : insets.top;
  const paddingBottom = hasTabBar ? 0 : insets.bottom;
  const gap = hasTopBarGap ? TOP_BAR_GAP : 0;

  const horizontalPadding = SIDE_PADDING[paddingSides];

  const horizontalAlignment =
    horizontalCenterAlignment === true ? "center" : "stretch";
  const verticalAlignment =
    verticalCenterAlignment === true ? "center" : "flex-start";

  const styles = StyleSheet.create({
    viewWrapper: {
      ...horizontalPadding,
      paddingTop,
      paddingBottom: paddingBottom + CONTENT_BOTTOM_GAP,
      gap,
      flex: 1,
    },
    scrollViewWrapper: {
      ...horizontalPadding,
      paddingTop,
      paddingBottom,
      gap,
      flex: 1,
    },
    viewContent: {
      flex: 1,
      alignItems: horizontalAlignment,
      justifyContent: verticalAlignment,
    },
    scrollContent: {
      flexGrow: 1,
      alignItems: horizontalAlignment,
      justifyContent: verticalAlignment,
    },
  });

  return {
    colors,
    styles,
  };
};

export default useScreenLayoutStyles;
