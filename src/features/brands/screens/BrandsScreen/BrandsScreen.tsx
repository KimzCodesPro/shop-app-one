import { Brand } from "@/components/ui/display";
import { ScreenLayout } from "@/components/ui/layout";
import { TopBar } from "@/components/ui/navigations";
import { FlashList } from "@shopify/flash-list";
import styles from "./BrandsScreen.styles";
import useBrandsScreen from "./useBrandsScreen";

const COLUMN_ALIGN = ["flex-start", "center", "flex-end"] as const;

const BrandsScreen = () => {
  const { t, brands } = useBrandsScreen();

  return (
    <ScreenLayout
      scrollable
      renderTopBar={() => <TopBar title={t("brands_title")} goBack />}
    >
      <FlashList
        data={brands}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <Brand
            name={item.name}
            logo={item.logo}
            style={[styles.brand, { alignSelf: COLUMN_ALIGN[index % 3] }]}
            onPress={() => {}}
          />
        )}
      />
    </ScreenLayout>
  );
};

export default BrandsScreen;
