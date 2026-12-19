import useFontStyles from "@/hooks/useFontStyles";
import { Text } from "react-native";
import { TypographyProps } from "./Typography.types";

const Typography = ({
  variant,
  children,
  style,
  color,
  textTransform,
  textDecorationLine,
  forceLanguage,
  textAlign = "left",
  ...reset
}: TypographyProps) => {
  const typographyStyles = useFontStyles(forceLanguage);

  return (
    <Text
      style={[
        typographyStyles[variant],
        { color, textTransform, textAlign, textDecorationLine },
        style,
      ]}
      {...reset}
    >
      {children}
    </Text>
  );
};

export default Typography;
