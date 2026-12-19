import Icon from "@/components/icons";
import { Pressable, View } from "react-native";
import { Typography } from "../../typography";
import { CustomBottomTabButtonProps } from "./CustomBottomTab.types";
import useCustomBottomTabStyles from "./useCustomBottomTabStyles";

const MAX_BADGE_COUNT = 9;

const CustomBottomTabButton = ({
  iconName,
  label,
  badge = 0,
  isFocused,
  ref,
  // Dropped on purpose: TabTrigger lays its slot out as a row, and the
  // button owns its own layout.
  style: _style,
  ...rest
}: CustomBottomTabButtonProps) => {
  const { styles, focusedColor, colors } = useCustomBottomTabStyles(isFocused);

  const badgeLabel = badge ? `${label}, ${badge}` : label;
  const displayBadge = badge > MAX_BADGE_COUNT ? `${MAX_BADGE_COUNT}+` : badge;

  return (
    <Pressable
      ref={ref}
      {...rest}
      role="tab"
      aria-selected={isFocused}
      accessibilityLabel={badgeLabel}
      style={styles.tabButton}
    >
      <View style={styles.tabItem}>
        <View style={styles.iconWrapper}>
          <Icon size="lg" name={iconName} color={focusedColor} />
          {!!badge && (
            <View style={styles.badge}>
              <Typography
                variant="xsmallBold"
                color={colors.foreground.contrast}
              >
                {displayBadge}
              </Typography>
            </View>
          )}
        </View>
        <Typography
          variant="xsmallBold"
          color={focusedColor}
          textTransform="capitalize"
        >
          {label}
        </Typography>
      </View>
    </Pressable>
  );
};

export default CustomBottomTabButton;
