import Icon from "@/components/icons";
import { Pressable, View } from "react-native";
import { Typography } from "../../typography";
import RowNavTrailing from "./RowNavTrailing";
import { RowNavProps } from "./RowNav.types";
import useRowNavStyles from "./useRowNavStyles";

const RowNav = ({
  variant,
  title,
  icon,
  style,
  onPress,
  ...trailingProps
}: RowNavProps) => {
  const { styles, rowNavItemColor } = useRowNavStyles();

  return (
    <Pressable style={[styles.container, style]} onPress={onPress}>
      <View style={styles.mainInfo}>
        <Icon
          name={icon}
          size="lg"
          color={rowNavItemColor[variant]}
        />
        <Typography variant="smallBold" color={rowNavItemColor[variant]}>
          {title}
        </Typography>
      </View>
      <RowNavTrailing {...trailingProps} />
    </Pressable>
  );
};

export default RowNav;
