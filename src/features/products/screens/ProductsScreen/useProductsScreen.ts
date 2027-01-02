import { useTheme, useTranslation } from "@/hooks";
import { PRODUCTS_LIST } from "@/mockData/products";
import { useLocalSearchParams, useRouter } from "expo-router";

const useProductsScreen = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const colors = useTheme();
  const { filterBy, filterValue } = useLocalSearchParams<{
    filterBy: string;
    filterValue: string;
  }>();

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
    products,
    openProductHandler,
    filterBy,
    filterValue,
  };
};

export default useProductsScreen;
