import { ProductCard } from "@/components/ui/card";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { Typography } from "@/components/ui/typography";
import { FlashList } from "@shopify/flash-list";
import styles from "./ProductsScreen.styles";
import useProductsScreen from "./useProductsScreen";

const ProductsScreen = () => {
  const { t, colors, products, openProductHandler } = useProductsScreen();

  return (
    <ScreenLayout
      scrollable
      renderTopBar={() => <TopBar title={t("products_title")} goBack />}
    >
      <FlashList
        data={products}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Typography variant="smallRegular" color={colors.foreground.tertiary}>
            {t("common_productCount", { count: products.length })}
          </Typography>
        }
        ListHeaderComponentStyle={styles.listHeader}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ index, item }) => (
          <ProductCard
            key={item.id}
            productName={item.productName}
            brand={item.brand}
            price={item.price}
            imgSrc={item.img}
            imageHeight="large"
            isFavorite={false}
            onPress={() => openProductHandler(item.id)}
            style={index % 2 === 0 ? styles.cardStart : styles.cardEnd}
          />
        )}
      />
    </ScreenLayout>
  );
};

export default ProductsScreen;
