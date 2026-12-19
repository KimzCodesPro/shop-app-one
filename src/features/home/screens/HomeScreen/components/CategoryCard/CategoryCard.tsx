import { categoryPlaceholder } from "@/assets/images";
import Typography from "@/components/ui/typography/Typography/Typography";
import { useTranslation } from "@/hooks";
import { Image } from "expo-image";
import { Pressable, View } from "react-native";
import { CategoryCardProps } from "./CategoryCard.types";
import useCategoryCardStyles from "./useCategoryCardStyles";

const CategoryCard = ({
  categoryName,
  productsCount,
  imgSrc,
  onPress,
  style,
}: CategoryCardProps) => {
  const { t } = useTranslation();
  const { styles, colors } = useCategoryCardStyles();

  return (
    <Pressable style={[styles.container, style]} onPress={onPress}>
      <View style={styles.content}>
        <Typography
          textTransform="capitalize"
          variant="normalBold"
          color={colors.foreground.primary}
        >
          {categoryName}
        </Typography>
        <Typography variant="xsmallRegular" color={colors.foreground.primary}>
          {t("home_categoryProductCount", { count: productsCount })}
        </Typography>
      </View>
      <Image
        placeholder={categoryPlaceholder}
        placeholderContentFit="cover"
        contentFit="cover"
        source={imgSrc}
        style={styles.img}
      />
    </Pressable>
  );
};

export default CategoryCard;
