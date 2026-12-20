import { View, ViewProps } from "react-native";
import useCustomBottomTabStyles from "./useCustomBottomTabStyles";

const CustomBottomTab = ({ style, ...rest }: ViewProps) => {
  const { styles } = useCustomBottomTabStyles();

  return (
    <View style={styles.safeAreaView}>
      <View style={[style, styles.tabBar]} {...rest} />
    </View>
  );
};

export default CustomBottomTab;
