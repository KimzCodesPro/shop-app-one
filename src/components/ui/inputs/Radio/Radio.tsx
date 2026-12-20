import { View } from "react-native";
import { RadioProps } from "./Radio.types";
import useRadioStyles from "./useRadioStyles";

const Radio = ({ isSelected, disabled, style }: RadioProps) => {
  const { styles } = useRadioStyles(isSelected, disabled);

  return (
    <View style={[styles.indicator, style]}>
      <View style={styles.innerIndicator} />
    </View>
  );
};

export default Radio;
