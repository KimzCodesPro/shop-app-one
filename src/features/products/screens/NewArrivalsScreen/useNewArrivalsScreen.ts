import { useTheme, useTranslation } from "@/hooks";
import { PRODUCTS_LIST } from "@/mockData/products";
import { useRouter } from "expo-router";

const useNewArrivalsScreen = () => {
  const { t } = useTranslation();
  const colors = useTheme();
  const router = useRouter();

  const products = PRODUCTS_LIST;

  return {
    t,
    colors,
    router,
    products,
  };
};

export default useNewArrivalsScreen;
