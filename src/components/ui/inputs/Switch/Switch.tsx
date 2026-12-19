import { View } from "react-native";
import { SwitchProps } from "./Switch.types";
import useSwitchStyles from "./useSwitchStyles";

const Switch = ({ enabled, disabled, style }: SwitchProps) => {
  const { styles } = useSwitchStyles(enabled, disabled);

  return (
    <View style={[styles.track, style]}>
      <View style={styles.indicator} />
    </View>
  );
};

export default Switch;
