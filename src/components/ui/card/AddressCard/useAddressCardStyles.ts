import radius from "@/constants/radius";
import { useTheme } from "@/hooks";
import { scalingMethods } from "@/utils";
import { StyleSheet } from "react-native";
const { HS, VS } = scalingMethods;

const useAddressCardStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    defaultIndicator: {
      position: "absolute",
      top: VS(5),
      start: HS(5),
      width: HS(17),
      height: VS(17),
      backgroundColor: colors.primary.base,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: radius.full,
    },
  });

  return { styles, colors };
};

export default useAddressCardStyles;
