import { IconName } from "@/components/icons";
import { TabTriggerSlotProps } from "expo-router/ui";
//updated
import { ComponentProps } from "react";
import { Pressable } from "react-native";

//updated
// expo-router types the slot ref as `Ref<View>`, but `View` is a component type
// (not an instance) in this React Native version, so use Pressable's own ref.
export type CustomBottomTabButtonProps = Omit<TabTriggerSlotProps, "ref"> & {
  //updated
  ref?: ComponentProps<typeof Pressable>["ref"];
  iconName: IconName;
  label: string;
  badge?: number;
};
