import { View } from "react-native";
import { SIDE_PADDING } from "../ScreenLayout/ScreenLayout.constants";
import { GutterProps } from "./Gutter.types";

const Gutter = ({ children, paddingSides = "both", style }: GutterProps) => {
  return <View style={[SIDE_PADDING[paddingSides], style]}>{children}</View>;
};

export default Gutter;
