import ProductCard from "@/components/ui/card/ProductCard/ProductCard";
import PromoBannerCard from "@/components/ui/card/PromoBannerCard/PromoBannerCard";
import StoreCard from "@/components/ui/card/StoreCard/StoreCard";
import { Carousel } from "@/components/ui/display";
import { ScreenLayout, SectionTitle } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { FlashList } from "@shopify/flash-list";
import { View } from "react-native";
import styles from "./StoreScreen.styles";
import useStoreScreen from "./useStoreScreen";

const StoreScreen = () => {
  const {
    t,
    store,
    slides,
    products,
    isFollowing,
    toggleFollowHandler,
    openAllProductsHandler,
    openProductHandler,
  } = useStoreScreen();

  return (
    <ScreenLayout
      renderTopBar={() => (
        <TopBar title={t("stores_storeDetailTitle")} goBack />
      )}
    >
      <FlashList
        ListHeaderComponent={() => (
          // store card info
          <View style={styles.header}>
            <StoreCard
              name={store.name}
              imgSrc={store.imgSrc}
              followerNumber={store.followerNumber}
              isFollowing={isFollowing}
              onFollowPress={toggleFollowHandler}
              // already on this store's page
              onPress={() => {}}
            />
            {/* same carousel as the home page */}
            <Carousel
              loop={true}
              autoplay={true}
              autoplayInterval={4000}
              data={slides}
              height={130}
              paginationDotType="circle"
              renderItem={(item) => (
                <PromoBannerCard
                  title={item.title}
                  shopName={item.shopName}
                  imgSrc={item.img}
                  onPress={() => {}}
                />
              )}
            />
            {/* "Products" + "See All" -> all store products */}
            <SectionTitle
              title={t("stores_storeProductsHeading")}
              actionBtn={{
                text: t("home_seeAll"),
                onPress: openAllProductsHandler,
              }}
            />
          </View>

          // carousel
        )}
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <ProductCard
            onPress={() => openProductHandler(item.id)}
            productName={item.productName}
            brand={item.brand}
            price={item.price}
            discountPrice={item.salePrice}
            imgSrc={item.img}
            isFavorite={false}
            style={index % 2 === 0 ? styles.cardStart : styles.cardEnd}
          />
        )}
      />
    </ScreenLayout>
  );
};

export default StoreScreen;
