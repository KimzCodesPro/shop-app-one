import { userSample } from "@/assets/images";
import { TextInput } from "@/components/ui/inputs";
import { ScreenLayout } from "@/components/ui/layout";
import { Tabs } from "@/components/ui/navigations";
import { CATEGORIES_LIST } from "@/features/home/data/categories";
import { useTranslation } from "@/hooks";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { CategoryTab, Header } from "./components";
import styles from "./homeScreenStyles";

const HomeScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();

  return (
    <ScreenLayout hasTabBar scrollable contentContainerStyle={styles.container}>
      <Header
        userName={t("home_greeting", { name: "Jonathan" })}
        meta={t("home_greetingSub")}
        imgSrc={userSample}
        unReadNotifications={true}
        onUserPress={() => router.navigate("/")}
        onFavoritePress={() => router.push("/")}
        onNotificationPress={() => router.push("/")}
      />
      <Pressable onPress={() => router.push("/")}>
        <TextInput
          icon="search"
          value=""
          placeholder={t("home_searchPlaceholder")}
        />
      </Pressable>
      <Tabs
        tabs={[
          {
            tabPrefix: "home",
            tabTitle: t("home_TabHome"),
            tabContent: (
              <View>
                <Text>all</Text>
              </View>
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
