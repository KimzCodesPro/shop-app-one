import { scalingMethods } from "@/utils";
import Svg, { Path } from "react-native-svg";
import { IconBase } from "../Icon.types";
const { HS, VS } = scalingMethods;

function Close({ size = 24, color, strokeWidth = 1.5, style }: IconBase) {
  return (
    <Svg
      width={HS(size)}
      height={VS(size)}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      <Path d="M18 6L6 18M6 6l12 12" />
    </Svg>
  );
}

export default Close;
