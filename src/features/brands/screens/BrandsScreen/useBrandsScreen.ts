import { useTheme, useTranslation } from "@/hooks";
import { BRANDS_LIST } from "@/mockData/brands";

const useBrandsScreen = () => {
  const { t } = useTranslation();
  const colors = useTheme();

  const brands = BRANDS_LIST;

  return {
    t,
    colors,
    brands,
  };
};

export default useBrandsScreen;
