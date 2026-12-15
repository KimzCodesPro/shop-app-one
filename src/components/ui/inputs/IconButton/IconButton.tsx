import Icon from "@/components/icons";
import { Pressable } from "react-native";
import { IconButtonProps } from "./types";
import useStyles from "./useStyles";

const IconButton = ({
  icon,
  onPress,
  variant = "primary",
  disabled = false,
  style,
}: IconButtonProps) => {
  const { styles, iconColor } = useStyles(variant, disabled);
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[style, styles.button]}
    >
      <Icon name={icon} size="xl" color={iconColor} />
    </Pressable>
  );
};

export default IconButton;
