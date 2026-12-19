import { StyleProp, ViewStyle } from "react-native";

export type ProductCardImageHeight = "small" | "large";

export type ProductCardProps = {
  productName: string;
  price: number;
  discountPrice?: number;
  brand: string;
  imgSrc: string;
  imageHeight?: ProductCardImageHeight;
  isFavorite: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};
