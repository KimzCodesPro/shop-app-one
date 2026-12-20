import { View } from "react-native";
import { Typography } from "../../typography";
import Avatar from "../Avatar/Avatar";
import { UserGreetingProps } from "./UserGreeting.types";
import useUserGreetingStyles from "./useUserGreetingStyles";

const UserGreeting = ({
  size,
  imgSrc,
  userName,
  meta,
  style,
}: UserGreetingProps) => {
  const { styles, TypographyMapping } = useUserGreetingStyles();

  const avatarSize = size === "lg" ? "md" : "sm";

  return (
    <View style={[styles.container, style]}>
      <Avatar imgSrc={imgSrc} size={avatarSize} />
      <View>
        <Typography
          variant={TypographyMapping[size].userName.font}
          color={TypographyMapping[size].userName.color}
        >
          {userName}
        </Typography>
        <Typography
          variant={TypographyMapping[size].meta.font}
          color={TypographyMapping[size].meta.color}
        >
          {meta}
        </Typography>
      </View>
    </View>
  );
};

export default UserGreeting;
