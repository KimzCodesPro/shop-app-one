import { View } from "react-native";
import { HomeCardProps } from "./HomeCard.types";
import useHomeCardStyles from "./useHomeCardStyles";

const HomeCard = ({ style }: HomeCardProps) => {
  const { styles } = useHomeCardStyles();

  return <View style={[styles.container, style]} />;
};

export default HomeCard;
