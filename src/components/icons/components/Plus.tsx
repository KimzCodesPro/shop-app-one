import { scalingMethods } from "@/utils";
import Svg, { Path } from "react-native-svg";
import { IconBase } from "../Icon.types";
const { HS, VS } = scalingMethods;

const Plus = ({
  size = 24,
  color = "black",
  strokeWidth = 1.5,
  style,
}: IconBase) => (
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
    <Path d="M12 5l0 14" />
    <Path d="M5 12l14 0" />
  </Svg>
);
export default Plus;
