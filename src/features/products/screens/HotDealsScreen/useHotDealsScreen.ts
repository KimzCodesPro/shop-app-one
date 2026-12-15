import { useTheme, useTranslation } from "@/hooks";
import { PRODUCTS_LIST } from "@/mockData/products";

const useHotDealsScreen = () => {
  const { t } = useTranslation();
  const colors = useTheme();

  // Hot deals are only the products that have a discount price.
  const products = PRODUCTS_LIST.filter((product) => product.salePrice);

  return {
    t,
    colors,
    products,
  };
};

export default useHotDealsScreen;
