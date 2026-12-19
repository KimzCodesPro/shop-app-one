import { useTranslation } from "@/hooks";
import { Text, View } from "react-native";
import iconMapper from "./components/iconMapper";
import { ICON_SIZES } from "./Icon.constants";
import { IconProps } from "./Icon.types";

const Icon = ({
  name,
  size = "lg",
  color,
  style,
  strokeWidth,
  flipOnRTL,
}: IconProps) => {
  const { direction } = useTranslation();

  const IconComponent = iconMapper[name];

  const shouldFlip = flipOnRTL && direction === "rtl";

  if (!IconComponent) {
    return (
      <View>
        <Text>{`Icon not found: ${name}`}</Text>
      </View>
    );
  }

  return (
    <IconComponent
      size={ICON_SIZES[size]}
      color={color}
      strokeWidth={strokeWidth}
      style={[style, { transform: [{ scaleX: shouldFlip ? -1 : 1 }] }]}
    />
  );
};

export default Icon;
