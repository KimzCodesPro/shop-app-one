import Icon from "@/components/icons";
import { Pressable, View } from "react-native";
import { CheckBoxProps } from "./CheckBox.types";
import useCheckBoxStyles from "./useCheckBoxStyles";

const CheckBox = ({ isChecked, disabled, onChange, style }: CheckBoxProps) => {
  const { styles, colors } = useCheckBoxStyles(isChecked, disabled);

  return (
    <Pressable
      onPress={onChange}
      disabled={disabled}
      style={[styles.container, style]}
    >
      {isChecked && (
        <View style={styles.indicator}>
          <Icon name="check" size="sm" color={colors.foreground.contrast} />
        </View>
      )}
    </Pressable>
  );
};

export default CheckBox;
