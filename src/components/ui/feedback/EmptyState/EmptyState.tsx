import { View } from "react-native";
import { Button } from "../../inputs";
import { Typography } from "../../typography";
import StatusHalo from "../StatusHalo/StatusHalo";
import { EMPTY_STATE_ICONS } from "./constants";
import { EmptyStateProps } from "./types";
import useStyles from "./useStyles";

const EmptyState = ({
  title,
  description,
  type,
  variant,
  style,
  actionBtn,
}: EmptyStateProps) => {
  const { styles, colors } = useStyles();

  return (
    <View style={[styles.container, style]}>
      <StatusHalo variant={variant} icon={EMPTY_STATE_ICONS[type]} />
      <View style={styles.textContainer}>
        <Typography
          variant="largeBold"
          textAlign="center"
          color={colors.foreground.primary}
        >
          {title}
        </Typography>

        <Typography
          variant="smallRegular"
          textAlign="center"
          color={colors.foreground.tertiary}
        >
          {description}
        </Typography>
      </View>
      {actionBtn?.onPress && actionBtn.title && (
        <Button
          variant="primary"
          title={actionBtn.title}
          onPress={actionBtn.onPress}
          style={styles.action}
        />
      )}
    </View>
  );
};

export default EmptyState;
