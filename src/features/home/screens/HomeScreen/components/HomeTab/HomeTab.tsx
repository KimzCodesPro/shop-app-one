import { PromoBannerCard } from "@/components/ui/card";
import { Carousel } from "@/components/ui/display";
import { View } from "react-native";
import { HomeTabProps } from "./types";

const HomeTab = ({ slides, products, brands }: HomeTabProps) => {
  return (
    <View>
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
            onPress={() => {}}
          />
        )}
      />
    </View>
  );
};

export default HomeTab;
