import { StatusVariant } from "@/types";
import { StyleProp, ViewStyle } from "react-native";
import { EMPTY_STATE_ICONS } from "./EmptyState.constants";

export type EmptyStateType = keyof typeof EMPTY_STATE_ICONS;

type EmptyStateAction = { title: string; onPress: () => void };

export type EmptyStateProps = {
  title: string;
  description: string;
  type: EmptyStateType;
  variant: StatusVariant;
  actionBtn?: EmptyStateAction;
  style?: StyleProp<ViewStyle>;
};
