import { Typography } from "@/components/ui/typography";
import { View } from "react-native";
import { SectionTitleProps } from "./types";
import useStyles from "./useStyles";
const SectionTitle = ({ title, actionBtn, style }: SectionTitleProps) => {
  const { colors, styles } = useStyles();

  return (
    <View style={[styles.container, style]}>
      <Typography variant="mediumBold" color={colors.foreground.primary}>
        {title}
      </Typography>
      {actionBtn && (
        <Typography
          variant="smallBold"
          color={colors.primary.base}
          onPress={actionBtn.onPress}
        >
          {actionBtn.text}
        </Typography>
      )}
    </View>
  );
};

export default SectionTitle;
