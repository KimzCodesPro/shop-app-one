import { StyleProp, ViewStyle } from "react-native";

export type SectionTitleProps = {
  title: string;
  size?: "lg" | "sm";
  actionBtn?: {
    text: string;
    onPress: () => void;
  };
  style?: StyleProp<ViewStyle>;
};
