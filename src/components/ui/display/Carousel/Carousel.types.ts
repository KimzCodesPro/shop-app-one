import { ReactElement } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { PaginationDotType } from "./PaginationDot/PaginationDot.types";

export type CarouselBaseProps<T> = {
  data: T[];
  height: number;
  renderItem: (item: T) => ReactElement;
  paginationDotType: PaginationDotType;
  loop?: boolean;
  // style for the pagination dots container, e.g. to overlay them on the slides
  indicatorContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
};

type CarouselPropsAutoPlay =
  | { autoplay?: false; autoplayInterval: never }
  | { autoplay?: true; autoplayInterval?: number };

export type CarouselProps<T> = CarouselBaseProps<T> & CarouselPropsAutoPlay;
