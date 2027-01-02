import { useTheme, useTranslation } from "@/hooks";
import { PRODUCTS_LIST } from "@/mockData/products";
import { useRouter } from "expo-router";

const useNewArrivalsScreen = () => {
  const { t } = useTranslation();
  const colors = useTheme();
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
    colors,
    router,
    products,
    openProductHandler,
  };
};

export default useNewArrivalsScreen;
