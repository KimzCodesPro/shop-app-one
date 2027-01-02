import { useTheme, useTranslation } from "@/hooks";
import { PRODUCTS_LIST } from "@/mockData/products";
import { useRouter } from "expo-router";

const useHotDealsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colors = useTheme();

  // Hot deals are only the products that have a discount price.
  const products = PRODUCTS_LIST.filter((product) => product.salePrice);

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
    products,
    openProductHandler,
  };
};

export default useHotDealsScreen;
