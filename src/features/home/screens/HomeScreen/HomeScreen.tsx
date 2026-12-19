import { userSample } from "@/assets/images";
import { TextInput } from "@/components/ui/inputs";
import { Gutter, ScreenLayout } from "@/components/ui/layout";
import { Tabs } from "@/components/ui/navigations";
import { useTranslation } from "@/hooks";
import { BRANDS_LIST } from "@/mockData/brands";
import { CATEGORIES_LIST } from "@/mockData/categories";
import { PRODUCTS_LIST, PRODUCTS_SLIDES } from "@/mockData/products";
import { useRouter } from "expo-router";
import { Pressable } from "react-native";
import { CategoryTab, HomeHeader, HomeTab } from "./components";
import styles from "./HomeScreen.styles";

const HomeScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <ScreenLayout
      paddingSides="none"
      hasTabBar
      scrollable
      contentContainerStyle={styles.container}
    >
      <Gutter>
        <HomeHeader
          userName={t("home_greeting", { name: "Jonathan" })}
          meta={t("home_greetingSub")}
          imgSrc={userSample}
          unReadNotifications={true}
          onUserPress={() => router.navigate("/")}
          onFavoritePress={() => router.push("/favorites")}
          onNotificationPress={() => router.push("/notifications")}
        />
      </Gutter>

      <Gutter>
        <Pressable onPress={() => router.push("/")}>
          <TextInput
            icon="search"
            value=""
            placeholder={t("home_searchPlaceholder")}
          />
        </Pressable>
      </Gutter>

      <Tabs
        tabs={[
          {
            tabPrefix: "home",
            tabTitle: t("home_TabHome"),
            tabContent: (
              <HomeTab
                slides={PRODUCTS_SLIDES}
                products={PRODUCTS_LIST}
                brands={BRANDS_LIST}
              />
            ),
          },
          {
            tabPrefix: "category",
            tabTitle: t("home_TabCategory"),
            tabContent: <CategoryTab categories={CATEGORIES_LIST} />,
          },
        ]}
        initialTab="home"
      />
    </ScreenLayout>
  );
};

export default HomeScreen;
