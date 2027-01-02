import { useTranslation } from "@/hooks";
import { PRODUCTS_LIST } from "@/mockData/products";
import { useRouter } from "expo-router";

const useFavoritesScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();

  const products = PRODUCTS_LIST;

  const openProductHandler = (itemId: number) => {
    router.push({
      pathname: "/productDetails",
      params: {
        id: itemId,
      },
    });
  };

  return {
    t,
    products,
    openProductHandler,
  };
};

export default useFavoritesScreen;
