import { View } from "react-native";
import { HomeCardProps } from "./types";
import useStyles from "./useStyles";

const HomeCard = ({ style }: HomeCardProps) => {
  const { styles } = useStyles();

  return <View style={[styles.container, style]} />;
};

export default HomeCard;
