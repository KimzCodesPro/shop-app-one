import { View } from "react-native";
import { DividerProps } from "./Divider.types";
import useDividerStyles from "./useDividerStyles";

const Divider = ({ space = "none", style }: DividerProps) => {
  const { styles } = useDividerStyles(space);

  return <View style={[styles.container, style]} />;
};

export default Divider;
