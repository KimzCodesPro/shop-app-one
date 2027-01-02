import { productPlaceholder } from "@/assets/images";
import { StoreCard } from "@/components/ui/card";
import { Carousel } from "@/components/ui/display";
import {
  Gutter,
  ScreenLayout,
  VerticalScrollView,
} from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { Typography } from "@/components/ui/typography";
import { Image } from "expo-image";
import { View } from "react-native";
import {
  ColorSwitcher,
  DiscountBadge,
  FavoriteButton,
  ProductStickyFooter,
  StockBadge,
} from "./components";
import styles from "./ProductDetailsScreen.styles";
import useProductDetailsScreen from "./useProductDetailsScreen";

const ProductDetailsScreen = () => {
  const {
    t,
    colors,
    productImages,
    discountPercentage,
    selectedColor,
    colorPalette,
    store,
    quantity,
    unitPrice,
    totalPrice,
    originalTotalPrice,
    quantityChangeHandler,
    addToCartHandler,
    openCartHandler,
    colorChangeHandler,
    openStoreHandler,
    toggleFollowStoreHandler,
  } = useProductDetailsScreen();

  return (
    <ScreenLayout
      paddingSides="none"
      hasTopBarGap={false}
      renderTopBar={() => (
        <Gutter>
          <TopBar
            title={t("products_title")}
            goBack
            actionBtn={{
              icon: "shopping-bag",
              onPress: openCartHandler,
            }}
          />
        </Gutter>
      )}
    >
      <VerticalScrollView>
        <View style={styles.carouselContainer}>
          <Carousel
            data={productImages}
            height={340}
            paginationDotType="pill"
            indicatorContainerStyle={styles.carouselIndicator}
            renderItem={(img) => (
              <Image
                source={img}
                placeholder={productPlaceholder}
                placeholderContentFit="cover"
                contentFit="cover"
                transition={1000}
                style={styles.carouselImage}
              />
            )}
          />
          <View style={styles.badgesRow}>
            <DiscountBadge discountPercentage={discountPercentage} />
            <StockBadge stockStatus="inStock" />
          </View>
        </View>
        <Gutter style={[styles.titleRow, styles.row]}>
          <Typography variant="mediumBold" color={colors.foreground.primary}>
            Box Bag Linar 1883
          </Typography>
          <FavoriteButton isFavorite={true} />
        </Gutter>
        <Gutter style={styles.row}>
          <ColorSwitcher
            selectedColor={selectedColor}
            colorPalette={colorPalette}
            onColorChange={colorChangeHandler}
          />
        </Gutter>
        <Gutter style={styles.row}>
          <StoreCard
            name={store.name}
            imgSrc={store.imgSrc}
            followerNumber={store.followerNumber}
            isFollowing={false}
            onFollowPress={toggleFollowStoreHandler}
            onPress={openStoreHandler}
          />
        </Gutter>
        <Gutter style={styles.descriptionRow}>
          <Typography
            variant="smallRegular"
            color={colors.foreground.secondary}
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industrys standard
          </Typography>
        </Gutter>
      </VerticalScrollView>
      <ProductStickyFooter
        quantity={quantity}
        onQuantityChange={quantityChangeHandler}
        unitPrice={unitPrice}
        totalPrice={totalPrice}
        originalTotalPrice={originalTotalPrice}
        onAddToCart={addToCartHandler}
      />
    </ScreenLayout>
  );
};

export default ProductDetailsScreen;
