import { View } from "react-native";
import { DividerProps } from "./types";
import useStyles from "./useStyles";

const Divider = ({ space = "none", style }: DividerProps) => {
  const { styles } = useStyles(space);

  return <View style={[styles.container, style]} />;
};

export default Divider;
