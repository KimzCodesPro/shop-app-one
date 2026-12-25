import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";

type TabItem = {
  tabTitle: string;
  tabPrefix: string;
  tabContent: ReactNode;
};

export type TabsProps = {
  withGutter?: boolean;
  tabs: TabItem[];
  initialTab: string;
  onTabChange?: (tabPrefix: string) => void;
  style?: StyleProp<ViewStyle>;
};
