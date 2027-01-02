import { View } from "react-native";
import DismissKeyboard from "../DismissKeyboard/DismissKeyboard";
import VerticalScrollView from "../VerticalScrollView/VerticalScrollView";
import { ScreenLayoutProps } from "./ScreenLayout.types";
import useScreenLayoutStyles from "./useScreenLayoutStyles";

const ScreenLayout = ({
  hasTabBar = false,
  hasTopBarGap = true,
  paddingSides = "both",
  children,
  contentContainerStyle,
  scrollable = false,
  dismissKeyboardOnTap = false,
  verticalCenterAlignment = false,
  horizontalCenterAlignment = false,
  scrollProps,
  renderTopBar,
}: ScreenLayoutProps) => {
  const { styles } = useScreenLayoutStyles({
    hasTopBar: !!renderTopBar,
    hasTabBar,
    hasTopBarGap,
    paddingSides,
    horizontalCenterAlignment,
    verticalCenterAlignment,
  });

  const topBar = renderTopBar?.();

  const ContentArea = dismissKeyboardOnTap ? DismissKeyboard : View;

  if (scrollable) {
    return (
      <View style={styles.scrollViewWrapper}>
        {topBar}
        <VerticalScrollView {...scrollProps}>
          <ContentArea style={[styles.scrollContent, contentContainerStyle]}>
            {children}
          </ContentArea>
        </VerticalScrollView>
      </View>
    );
  }

  return (
    <View style={styles.viewWrapper}>
      {topBar}
      <ContentArea style={[styles.viewContent, contentContainerStyle]}>
        {children}
      </ContentArea>
    </View>
  );
};

export default ScreenLayout;
