import { useTheme, useTranslation } from "@/hooks";
import { PRODUCTS_LIST } from "@/mockData/products";
import { useLocalSearchParams } from "expo-router";

const useProductsScreen = () => {
  const { t } = useTranslation();
  const colors = useTheme();
  const { filterBy, filterValue } = useLocalSearchParams<{
    filterBy: string;
    filterValue: string;
  }>();

  const products = PRODUCTS_LIST;

  return {
    t,
    colors,
    products,
    filterBy,
    filterValue,
  };
};

export default useProductsScreen;
