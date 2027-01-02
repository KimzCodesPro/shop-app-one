import { ProductCard } from "@/components/ui/card";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { FlashList } from "@shopify/flash-list";
import styles from "./FavoritesScreen.styles";
import useFavoritesScreen from "./useFavoritesScreen";

const FavoritesScreen = () => {
  const { t, products, openProductHandler } = useFavoritesScreen();

  return (
    <ScreenLayout
      scrollable
      renderTopBar={() => <TopBar title={t("favorites_title")} goBack />}
    >
      <FlashList
        data={products}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ index, item }) => (
          <ProductCard
            key={item.id}
            productName={item.productName}
            brand={item.brand}
            price={item.price}
            imgSrc={item.img}
            imageHeight="large"
            isFavorite
            onPress={() => openProductHandler(item.id)}
            style={index % 2 === 0 ? styles.cardStart : styles.cardEnd}
          />
        )}
      />
    </ScreenLayout>
  );
};

export default FavoritesScreen;
