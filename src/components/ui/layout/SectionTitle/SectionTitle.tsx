import { Typography } from "@/components/ui/typography";
import { View } from "react-native";
import { FONT_SIZES } from "./SectionTitle.constants";
import { SectionTitleProps } from "./SectionTitle.types";
import useSectionTitleStyles from "./useSectionTitleStyles";

const SectionTitle = ({
  title,
  actionBtn,
  size = "lg",
  style,
}: SectionTitleProps) => {
  const { colors, styles } = useSectionTitleStyles();
  const fontSize = FONT_SIZES[size];

  return (
    <View style={[styles.container, style]}>
      <Typography variant="mediumBold" color={colors.foreground.primary}>
        {title}
      </Typography>
      {actionBtn && (
        <Typography
          variant={fontSize}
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
