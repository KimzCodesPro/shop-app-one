import { scalingMethods } from "@/utils";
import Svg, { Path } from "react-native-svg";
import { IconBase } from "../Icon.types";
const { HS } = scalingMethods;

function ChevronLeft({ size = 24, color, strokeWidth = 1.5, style }: IconBase) {
  return (
    <Svg
      width={HS(size)}
      height={HS(size)}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      <Path d="M15 6l-6 6l6 6" />
    </Svg>
  );
}

export default ChevronLeft;
