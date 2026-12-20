import { useTheme } from "@/hooks";
import { StyleSheet } from "react-native";

const useHomeCardStyles = () => {
  const colors = useTheme();

  const styles = StyleSheet.create({
    container: {},
  });

  return { styles, colors };
};

export default useHomeCardStyles;
