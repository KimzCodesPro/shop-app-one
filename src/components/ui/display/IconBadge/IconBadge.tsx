import Icon from "@/components/icons";
import { View } from "react-native";
import { IconBadgeProps } from "./IconBadge.types";
import useIconBadgeStyles from "./useIconBadgeStyles";

const IconBadge = ({ icon, style, variant = "info" }: IconBadgeProps) => {
  const { styles, iconColors } = useIconBadgeStyles();

  return (
    <View style={[styles.container, style]}>
      <Icon
        name={icon}
        size="lg"
        color={iconColors[variant]}
      />
    </View>
  );
};

export default IconBadge;
