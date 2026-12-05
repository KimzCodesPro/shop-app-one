import { View } from "react-native";
import { ProductCardProps } from "./types";
import useStyles from "./useStyles";

const ProductCard = ({ style }: ProductCardProps) => {
  const { styles } = useStyles();

  return <View style={[styles.container, style]} />;
};

export default ProductCard;
