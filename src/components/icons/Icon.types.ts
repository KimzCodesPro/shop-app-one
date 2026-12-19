import { ColorValue, StyleProp, ViewStyle } from "react-native";
import iconMapper from "./components/iconMapper";
import { ICON_SIZES } from "./Icon.constants";

export type IconName = keyof typeof iconMapper;
export type IconSize = keyof typeof ICON_SIZES;

export type IconBase = {
  size?: number;
  strokeWidth?: number;
  color?: ColorValue;
  style?: StyleProp<ViewStyle>;
};

export type IconProps = {
  name: IconName;
  flipOnRTL?: boolean;
  size?: IconSize;
} & Omit<IconBase, "size">;
