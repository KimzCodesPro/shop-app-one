import { ProductCard, PromoBannerCard } from "@/components/ui/card";
import { Brand, Carousel } from "@/components/ui/display";
import Gutter from "@/components/ui/layout/Gutter/Gutter";
import { useTranslation } from "@/hooks";
import { useRouter } from "expo-router";
import { View } from "react-native";
import Section from "../Section/Section";
import styles from "./HomeTab.styles";
import { HomeTabProps } from "./HomeTab.types";

const HomeTab = ({ slides, products, brands }: HomeTabProps) => {
  const { t } = useTranslation();
  const router = useRouter();

  const openProductHandler = (itemId: number) => {
    router.push({
      pathname: "/productDetails",
      params: {
        id: itemId,
      },
    });
  };

  return (
    <View>
      <Gutter>
        <Carousel
          loop={true}
          autoplay={true}
          autoplayInterval={4000}
          data={slides}
          height={135}
          paginationDotType="circle"
          renderItem={(item) => (
            <PromoBannerCard
              key={item.id}
              title={item.title}
              shopName={item.shopName}
              imgSrc={item.img}
              onPress={() =>
                router.push({
                  pathname: "/products",
                  params: { filterBy: "promotion", filterValue: item.title },
                })
              }
            />
          )}
        />
      </Gutter>

      <View style={styles.sectionsContainer}>
        {/* brand section */}
        <Section
          title={t("common_popularBrands")}
          actionBtn={{
            text: t("home_seeAll"),
            onPress: () => router.push("/brands"),
          }}
          itemHorizontalSpace="large"
          items={brands}
          renderItem={(item) => (
            <Brand
              key={item.id}
              name={item.name}
              logo={item.logo}
              onPress={() => {}}
            />
          )}
        />
        {/* new arrivals sections */}
        <Section
          title={t("common_newArrivals")}
          actionBtn={{
            text: t("home_seeAll"),
            onPress: () => router.push("/products/newArrivals"),
          }}
          itemHorizontalSpace="small"
          items={products}
          renderItem={(item) => (
            <ProductCard
              style={styles.product}
              key={item.id}
              productName={item.productName}
              brand={item.brand}
              price={item.price}
              imgSrc={item.img}
              isFavorite={false}
              onPress={() => openProductHandler(item.id)}
            />
          )}
        />
        {/* Hot Deals sections */}
        <Section
          title={t("common_hotDeals")}
          actionBtn={{
            text: t("home_seeAll"),
            onPress: () => router.push("/products/hotDeals"),
          }}
          itemHorizontalSpace="small"
          items={products}
          renderItem={(item) => (
            <ProductCard
              style={styles.product}
              key={item.id}
              productName={item.productName}
              brand={item.brand}
              price={item.price}
              discountPrice={item.salePrice}
              imgSrc={item.img}
              isFavorite={false}
              onPress={() => openProductHandler(item.id)}
            />
          )}
        />
      </View>
    </View>
  );
};

export default HomeTab;
