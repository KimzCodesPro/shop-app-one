import { productPlaceholder } from "@/assets/images";
import Icon from "@/components/icons";
import { calculateDiscountPercentage, formatPrice } from "@/utils";
import { Image } from "expo-image";
import { Pressable, View } from "react-native";
import { Typography } from "../../typography";
import { ProductCardProps } from "./ProductCard.types";
import useProductCardStyles from "./useProductCardStyles";

const ProductCard = ({
  style,
  imgSrc,
  imageHeight = "small",
  productName,
  price,
  discountPrice,
  brand,
  isFavorite = false,
  onPress,
}: ProductCardProps) => {
  const { styles, colors } = useProductCardStyles(imageHeight);

  const handleToggleFavorite = () => {};

  return (
    <Pressable style={[styles.container, style]} onPress={onPress}>
      <View style={styles.header}>
        <Image
          source={imgSrc}
          placeholder={productPlaceholder}
          placeholderContentFit="cover"
          contentFit="cover"
          style={styles.headerProductImage}
          transition={1000}
        />
        {discountPrice && (
          <View style={styles.headerDiscountBadge}>
            <Typography variant="xsmallBold" color={colors.foreground.contrast}>
              {calculateDiscountPercentage(price, discountPrice)}
            </Typography>
          </View>
        )}
        <Pressable
          onPress={handleToggleFavorite}
          style={styles.headerFavoriteButton}
        >
          <Icon
            size="md"
            name={isFavorite ? "heart-filled" : "heart"}
            color={isFavorite ? colors.danger.base : colors.foreground.tertiary}
          />
        </Pressable>
      </View>
      <View style={styles.info}>
        <Typography
          variant="smallBold"
          textTransform="capitalize"
          numberOfLines={1}
          color={colors.foreground.primary}
        >
          {productName}
        </Typography>
        <Typography
          variant="xsmallRegular"
          textTransform="capitalize"
          numberOfLines={1}
          color={colors.foreground.secondary}
        >
          {brand}
        </Typography>
      </View>
      <View style={styles.priceContainer}>
        <Typography variant="smallBold" color={colors.foreground.primary}>
          {formatPrice(discountPrice ? discountPrice : price)}
        </Typography>
        {discountPrice && (
          <Typography
            textDecorationLine="line-through"
            variant="xsmallRegular"
            color={colors.foreground.secondary}
          >
            {formatPrice(price)}
          </Typography>
        )}
      </View>
    </Pressable>
  );
};

export default ProductCard;
