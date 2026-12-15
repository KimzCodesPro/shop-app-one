import { useTranslation } from "@/hooks";
import { PRODUCTS_LIST } from "@/mockData/products";

const useFavoritesScreen = () => {
  const { t } = useTranslation();

  const products = PRODUCTS_LIST;

  return {
    t,
    products,
  };
};

export default useFavoritesScreen;
